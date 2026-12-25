// Saves the review comments. Runs on Cloudflare; the pages themselves do not
// need it. Browser side: comments/comments.js
import { DurableObject } from "cloudflare:workers";

const MOST = 2000;                 // comments kept in all
const LIMIT = 30, WINDOW = 600000; // writes per visitor in 10 minutes

export class Comments extends DurableObject {
    writes = new Map(); // kept in memory only, never saved

    constructor(ctx, env) {
        super(ctx, env);
        this.sql = ctx.storage.sql;
        this.sql.exec(`CREATE TABLE IF NOT EXISTS comments (
            id TEXT PRIMARY KEY, page TEXT NOT NULL, name TEXT NOT NULL, text TEXT NOT NULL,
            spot TEXT, created INTEGER NOT NULL, done INTEGER NOT NULL DEFAULT 0)`);
    }

    list() {
        return this.sql.exec("SELECT * FROM comments ORDER BY created").toArray()
            .map(row => ({ ...row, spot: row.spot && JSON.parse(row.spot), done: Boolean(row.done) }));
    }

    tooMany(visitor) {
        const now = Date.now();
        const recent = (this.writes.get(visitor) ?? []).filter(time => now - time < WINDOW);
        if (this.writes.size > 5000) this.writes.clear();
        this.writes.set(visitor, [...recent, now]);
        return recent.length >= LIMIT;
    }

    add(visitor, { page, name, text, spot }) {
        if (this.tooMany(visitor)) return { status: 429 };
        if (this.sql.exec("SELECT COUNT(*) AS n FROM comments").one().n >= MOST) return { status: 507 };
        const id = crypto.randomUUID();
        this.sql.exec("INSERT INTO comments (id, page, name, text, spot, created) VALUES (?, ?, ?, ?, ?, ?)",
            id, page, name, text, spot && JSON.stringify(spot), Date.now());
        return { status: 201, id };
    }

    setDone(visitor, id, done) {
        if (this.tooMany(visitor)) return { status: 429 };
        return { status: this.sql.exec("UPDATE comments SET done = ? WHERE id = ?", done ? 1 : 0, id).rowsWritten ? 200 : 404 };
    }
}

const reply = (body, status = 200) =>
    Response.json(body, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });

const words = (value, most) => {
    const text = typeof value === "string" ? value.trim() : "";
    return text && text.length <= most ? text : null;
};

function readSpot(spot) {
    if (!spot || typeof spot !== "object") return null;
    const path = words(spot.path, 500);
    const share = value => typeof value === "number" && value >= 0 && value <= 1;
    if (!path || !share(spot.x) || !share(spot.y)) return null;
    return { path, x: spot.x, y: spot.y, text: words(spot.text, 80) ?? "" };
}

async function readBody(request) {
    const raw = await request.text();
    if (raw.length > 8000) return null;
    try {
        const body = JSON.parse(raw);
        return body && typeof body === "object" ? body : null;
    } catch {
        return null;
    }
}

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        const [, id] = url.pathname.match(/^\/api\/comments(?:\/([\w-]{1,40}))?$/) ?? [];
        if (!/^\/api\/comments(\/|$)/.test(url.pathname)) return env.ASSETS.fetch(request);

        const store = env.COMMENTS.get(env.COMMENTS.idFromName("site"));
        if (request.method === "GET" && !id) return reply(await store.list());

        // Only pages on this site may write
        if (request.headers.get("Origin") !== url.origin) return reply({ error: "Not allowed" }, 403);
        const visitor = request.headers.get("CF-Connecting-IP") ?? "local";

        if (request.method === "POST" && !id) {
            const body = await readBody(request);
            const page = body && /^[a-z0-9-]{1,40}$/.test(body.page) ? body.page : null;
            const name = words(body?.name, 40);
            const text = words(body?.text, 1000);
            if (!page || !name || !text) return reply({ error: "Missing name or comment" }, 400);
            const result = await store.add(visitor, { page, name, text, spot: readSpot(body.spot) });
            return reply(result, result.status);
        }
        if (request.method === "PATCH" && id) {
            const body = await readBody(request);
            if (typeof body?.done !== "boolean") return reply({ error: "Missing done" }, 400);
            const result = await store.setDone(visitor, id, body.done);
            return reply(result, result.status);
        }
        return reply({ error: "Not found" }, 404);
    },
};
