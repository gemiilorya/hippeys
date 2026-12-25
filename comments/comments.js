// Review comments: double-click any part of a page to leave one.
// To turn this off, delete the line in js/layout.js that imports this file.
// Everything here sits in its own shadow root, so it cannot change the site.
const API = "/api/comments";
const page = location.pathname.split("/").pop().replace(/\.html$/, "") || "index";
const PAGES = {
    "index": "Home", "products": "Our Meats", "ring-bologna": "Ring Bologna", "franks": "Franks",
    "meat-sticks": "Meat Sticks", "how-we-make-it": "How We Make It", "our-story": "Our Story",
    "reviews": "Reviews", "wholesale": "For Retailers", "where-to-buy": "Where to Buy", "factory-sale": "Factory Sale",
};
// A double-click here already means something else
const BUSY = "a, button, input, select, textarea, label, summary, iframe, dialog, .leaflet-container";

const STYLE = `
:host { display: contents; }
* { box-sizing: border-box; margin: 0; }
[hidden] { display: none !important; }
.ui { font: 400 1.0625rem/1.4 "Rokkitt", Georgia, serif; color: #0F2240; }
button { font: inherit; font-weight: 700; color: inherit; min-height: 44px; padding: 0 1rem; border: 2px solid #0F2240; border-radius: 6px; background: #fff; cursor: pointer; }
button:hover { background: #F5EEDF; }
button.main { background: #0F2240; color: #fff; }
button.main:hover { background: #1c3a68; }
button.plain { border-color: transparent; background: none; text-decoration: underline; text-underline-offset: 4px; padding: 0 .5rem; }
button:disabled { opacity: .6; cursor: default; }
:focus-visible { outline: 3px solid #B4500F; outline-offset: 2px; }
.pin { position: absolute; z-index: 40; width: 36px; height: 36px; min-height: 0; padding: 0; border-radius: 50% 50% 50% 4px; background: #F5D080; box-shadow: 0 3px 8px rgb(15 34 64 / .4); font-size: 1rem; line-height: 1; }
.pin:hover, .pin.on { background: #FFE9B0; }
.pin.done { background: #DCE5DA; }
.tab { position: fixed; z-index: 60; right: 16px; bottom: calc(16px + env(safe-area-inset-bottom)); background: #F5D080; box-shadow: 0 4px 14px rgb(15 34 64 / .4); border-radius: 999px; }
.tab:hover { background: #FFE9B0; }
.card { position: fixed; z-index: 61; background: #fff; border: 2px solid #0F2240; border-radius: 10px; box-shadow: 0 12px 36px rgb(15 34 64 / .4); padding: 1rem; width: min(22rem, calc(100vw - 24px)); max-height: min(34rem, calc(100dvh - 24px)); overflow-y: auto; overscroll-behavior: contain; }
.panel { right: 12px; bottom: calc(12px + env(safe-area-inset-bottom)); }
.top { display: flex; align-items: center; justify-content: space-between; gap: .5rem; }
h2 { font: 700 1.375rem/1.2 "Rokkitt", Georgia, serif; }
h3 { font: 700 1.0625rem/1.3 "Rokkitt", Georgia, serif; margin-top: 1rem; }
ol { padding-left: 1.4rem; margin: .5rem 0 .75rem; }
li + li { margin-top: .25rem; }
.row { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem; margin-top: .75rem; }
.list { list-style: none; padding: 0; margin: .5rem 0 0; }
.item { display: block; width: 100%; height: auto; min-height: 44px; padding: .5rem .75rem; text-align: left; font-weight: 400; border: 1px solid #0F224055; overflow-wrap: anywhere; }
.item b, .who b { font-weight: 700; }
.note { font-size: 1rem; color: #4a4038; }
form .note { margin-top: .5rem; }
.who { padding-right: .5rem; }
.words { margin-top: .5rem; white-space: pre-wrap; overflow-wrap: anywhere; }
label { display: block; font-weight: 700; margin-top: .75rem; }
.check { display: inline-flex; align-items: center; gap: .5rem; min-height: 44px; font-weight: 400; margin-top: .5rem; }
.check input { width: 20px; height: 20px; accent-color: #0F2240; }
input[type=text], textarea { display: block; width: 100%; font: inherit; color: inherit; padding: .625rem; margin-top: .25rem; border: 1px solid #0F2240; border-radius: 6px; background: #fff; }
textarea { min-height: 6rem; resize: vertical; }
.error { color: #A3260B; font-weight: 700; margin-top: .5rem; }
.pick { position: fixed; inset: 0; z-index: 70; cursor: crosshair; background: rgb(15 34 64 / .12); }
.pick p { position: absolute; left: 50%; bottom: calc(16px + env(safe-area-inset-bottom)); transform: translateX(-50%); display: flex; align-items: center; gap: .75rem; width: max-content; max-width: calc(100vw - 24px); padding: .5rem .5rem .5rem 1rem; background: #0F2240; color: #fff; border-radius: 10px; font-weight: 700; }
.pick button { color: #0F2240; flex: none; }
`;

// Browsers can block storage; then the name and the instructions are not remembered
const memory = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { /* not remembered */ } },
};

// el("button", { class: "main", onclick }, "Post"): text is always plain text, never HTML
function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
        if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
        else if (value === true) node.setAttribute(key, "");
        else if (value !== false && value != null) node.setAttribute(key, value);
    }
    node.append(...children.filter(child => child != null));
    return node;
}

/* Where a comment belongs: a path to the part, and how far across and down it.
   The part's own words are kept too, so the pin can follow it if it moves. */
const wordsOf = part => (part.getAttribute("alt") || part.textContent).replace(/\s+/g, " ").trim().slice(0, 80);

function pathTo(part) {
    const steps = [];
    for (let node = part; node && node !== document.body; node = node.parentElement) {
        if (node.id && document.querySelectorAll(`#${CSS.escape(node.id)}`).length === 1) {
            steps.unshift(`#${CSS.escape(node.id)}`);
            return steps.join(" > ");
        }
        const twins = [...node.parentElement.children].filter(child => child.localName === node.localName);
        steps.unshift(`${node.localName}:nth-of-type(${twins.indexOf(node) + 1})`);
    }
    return ["body", ...steps].join(" > ");
}

function spotAt(x, y) {
    let part = document.elementFromPoint(x, y);
    if (!part || part === host) return null;
    part = part.closest("svg")?.parentElement ?? part;
    const box = part.getBoundingClientRect();
    const share = (at, from, size) => Math.min(1, Math.max(0, size ? (at - from) / size : 0));
    return { path: pathTo(part), x: share(x, box.left, box.width), y: share(y, box.top, box.height), text: wordsOf(part) };
}

function findPart({ path, text }) {
    let part = null;
    try { part = document.querySelector(path); } catch { /* an old or broken path */ }
    if (!text || (part && wordsOf(part) === text)) return part;
    const tag = path.match(/([a-z][\w-]*)(?::nth-of-type\(\d+\))?$/)?.[1];
    const moved = tag && !path.endsWith(`#${tag}`) ? [...document.querySelectorAll(tag)].find(other => wordsOf(other) === text) : null;
    return moved ?? part;
}

const host = document.createElement("div");
host.id = "review-comments";
const root = host.attachShadow({ mode: "open" });
const pins = el("div", { class: "ui" });
const ui = el("div", { class: "ui" });
root.append(el("style", {}, STYLE), pins, ui);

let comments = [];
let showDone = false;
let draft = null;
let openCard = null;
const when = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

async function send(path, method, body) {
    const response = await fetch(API + path, {
        method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
    if (!response.ok) throw Object.assign(new Error(`Comments answered ${response.status}.`), { status: response.status });
    return response.json();
}

async function load() {
    const response = await fetch(API, { cache: "no-store" });
    if (!response.ok) throw new Error(`Comments answered ${response.status}.`);
    comments = await response.json();
    drawPins();
    tab.textContent = `Comments (${comments.filter(comment => !comment.done).length})`;
}

/* Pins */
const here = () => comments.filter(comment => comment.page === page && (showDone || !comment.done));

function drawPins() {
    pins.replaceChildren(...here().map((comment, i) => {
        const pin = el("button", {
            type: "button", class: `pin${comment.done ? " done" : ""}`, "aria-label": `Comment ${i + 1} by ${comment.name}`,
            onclick: () => showComment(comment, pin),
        }, comment.done ? "✓" : String(i + 1));
        pin.comment = comment;
        return pin;
    }));
    placePins();
}

function placePins() {
    const width = document.documentElement.clientWidth;
    for (const pin of pins.children) {
        const { spot } = pin.comment;
        const box = spot && findPart(spot)?.getBoundingClientRect();
        pin.hidden = !box || (!box.width && !box.height);
        if (pin.hidden) continue;
        const left = box.left + scrollX + box.width * spot.x;
        pin.style.left = `${Math.min(width - 40, Math.max(4, left))}px`;
        pin.style.top = `${Math.max(4, box.top + scrollY + box.height * spot.y - 36)}px`;
    }
}

/* Cards: one open at a time. Escape or Close puts the focus back. */
function show(card, from) {
    close(false);
    openCard = card;
    card.from = from;
    ui.append(card);
    tab.hidden = card.classList.contains("panel");
    card.focus({ preventScroll: true });
}

function close(refocus = true) {
    if (!openCard) return;
    const { from } = openCard;
    openCard.remove();
    openCard = null;
    draft = null;
    tab.hidden = false;
    for (const pin of pins.children) pin.classList.remove("on");
    if (refocus) (from?.isConnected ? from : tab).focus({ preventScroll: true });
}

const heading = text => el("div", { class: "top" }, el("h2", {}, text),
    el("button", { type: "button", class: "plain", onclick: () => close() }, "Close"));

const card = (label, kind, ...children) =>
    el("section", { class: `card ${kind}`, role: "dialog", "aria-label": label, tabindex: "-1" }, ...children);

function putBeside(box, x, y) {
    const { width, height } = box.getBoundingClientRect();
    const fit = (at, size, room) => Math.max(12, Math.min(at, room - size - 12));
    const left = x + 16 + width < innerWidth - 12 ? x + 16 : x - 16 - width;
    box.style.left = `${fit(left, width, document.documentElement.clientWidth)}px`;
    box.style.top = `${fit(y, height, innerHeight)}px`;
}

function showComment(comment, pin) {
    const done = el("button", { type: "button", class: comment.done ? "" : "main", onclick: async () => {
        done.disabled = true;
        try {
            await send(`/${comment.id}`, "PATCH", { done: !comment.done });
            close();
            await load();
        } catch {
            done.disabled = false;
            box.append(el("p", { class: "error", role: "alert" }, "That did not save. Please try again."));
        }
    } }, comment.done ? "Open again" : "Mark as done");
    const box = card("Comment", pin ? "" : "panel",
        heading("Comment"),
        el("p", { class: "who" }, el("b", {}, comment.name), ` · ${when.format(comment.created)}`),
        el("p", { class: "words" }, comment.text),
        !pin && comment.spot ? el("p", { class: "note" }, "This part of the page has changed or is not showing right now.") : null,
        el("div", { class: "row" }, done));
    show(box, pin);
    if (!pin) return;
    pin.classList.add("on");
    const at = pin.getBoundingClientRect();
    putBeside(box, at.right, at.top);
}

function write(spot, x, y) {
    const name = el("input", { type: "text", id: "who", maxlength: "40", autocomplete: "name", required: true });
    const text = el("textarea", { id: "what", maxlength: "1000", required: true });
    const post = el("button", { type: "submit", class: "main" }, "Post comment");
    const error = el("p", { class: "error", role: "alert", hidden: true });
    name.value = memory.get("comments-name") ?? "";
    const box = card("Add a comment", x == null ? "panel" : "",
        heading("Add a comment"),
        el("p", { class: "note" }, spot ? "It will be pinned right here." : "About this whole page."),
        el("form", { onsubmit: async event => {
            event.preventDefault();
            post.disabled = true;
            error.hidden = true;
            try {
                await send("", "POST", { page, name: name.value, text: text.value, spot });
                memory.set("comments-name", name.value);
                draft = null;
                close();
                await load();
            } catch ({ status }) {
                post.disabled = false;
                error.textContent = status === 429
                    ? "That is a lot of comments at once. Wait a few minutes, then post again."
                    : "That did not save. Your words are still here, so please try again.";
                error.hidden = false;
            }
        } },
            el("label", { for: "who" }, "Your name"), name,
            el("label", { for: "what" }, "Comment"), text,
            error,
            el("p", { class: "note" }, "Anyone who opens this site can read it."),
            el("div", { class: "row" }, post)));
    show(box);
    draft = text;
    if (x != null) putBeside(box, x, y);
    (name.value ? text : name).focus({ preventScroll: true });
}

/* The next click picks the part, even on links, buttons and photos */
function pick() {
    close(false);
    tab.hidden = true;
    const stop = () => { layer.remove(); tab.hidden = false; removeEventListener("keydown", onKey, true); };
    const onKey = event => { if (event.key === "Escape") { event.stopPropagation(); stop(); tab.focus(); } };
    const layer = el("div", { class: "pick", onclick: ({ clientX, clientY, target }) => {
        if (target !== layer) return;
        stop();
        write(spotAt(clientX, clientY), clientX, clientY);
    } }, el("p", {}, "Click the part you mean", el("button", { type: "button", onclick: () => { stop(); tab.focus(); } }, "Cancel")));
    ui.append(layer);
    addEventListener("keydown", onKey, true);
    layer.querySelector("button").focus({ preventScroll: true });
}

function openPanel() {
    memory.set("comments-seen", "yes");
    const item = comment => el("li", {}, el("button", { type: "button", class: "item", onclick: () => goTo(comment) },
        el("b", {}, `${comment.done ? "✓ " : ""}${comment.name}: `), comment.text.length > 110 ? `${comment.text.slice(0, 110)}…` : comment.text));
    const others = comments.filter(comment => comment.page !== page && (showDone || !comment.done));
    const list = (title, items) => items.length ? [el("h3", {}, title), el("ul", { class: "list" }, ...items.map(item))] : [];
    show(card("Comments", "panel",
        heading("Leave a comment"),
        el("ol", {},
            el("li", {}, "Double-click the part of the page you want to talk about. On a phone, double-tap it."),
            el("li", {}, "Type your name and your comment, then press Post comment."),
            el("li", {}, "Click a yellow pin to read a comment. Mark it as done once it is fixed.")),
        el("p", { class: "note" }, "For a link, button, video or map, use Pick a spot instead of double-clicking."),
        el("div", { class: "row" },
            el("button", { type: "button", class: "main", onclick: pick }, "Pick a spot"),
            el("button", { type: "button", onclick: () => write(null) }, "Whole page")),
        el("label", { class: "check" }, el("input", { type: "checkbox", checked: showDone, onchange: event => {
            showDone = event.target.checked;
            drawPins();
            openPanel();
        } }), "Show comments marked as done"),
        ...list(`On this page (${here().length})`, here()),
        ...Object.keys(PAGES).flatMap(key => list(PAGES[key], others.filter(comment => comment.page === key)))));
}

function goTo(comment) {
    if (comment.page !== page) {
        location.href = `./${comment.page === "index" ? "" : comment.page}?comment=${comment.id}`;
        return;
    }
    const pin = [...pins.children].find(other => other.comment.id === comment.id);
    if (!pin || pin.hidden) return showComment(comment);
    close(false);
    scrollTo({ top: pin.offsetTop - innerHeight / 3, behavior: "instant" });
    showComment(comment, pin);
}

const tab = el("button", { type: "button", class: "tab", "aria-haspopup": "dialog", onclick: openPanel }, "Comments");

function startAt(event) {
    if (openCard && (draft?.value || event.composedPath().includes(host))) return; // never throw away typed words
    if (event.composedPath().includes(host) || event.target.closest?.(BUSY)) return;
    getSelection()?.removeAllRanges();
    write(spotAt(event.clientX, event.clientY), event.clientX, event.clientY);
}

async function start() {
    document.body.append(host);
    await load(); // no comments service, no button
    ui.append(tab);

    document.documentElement.style.touchAction = "manipulation"; // double-tap comments; pinch still zooms
    document.addEventListener("dblclick", event => { if (!openCard) startAt(event); });
    let last = null;
    document.addEventListener("pointerup", event => {
        if (event.pointerType !== "touch") return;
        const again = last && event.timeStamp - last.time < 350 && Math.hypot(event.clientX - last.x, event.clientY - last.y) < 30;
        last = again ? null : { time: event.timeStamp, x: event.clientX, y: event.clientY };
        // After the tap has finished, so it does not press something in the new card
        if (again) setTimeout(() => { if (!openCard) startAt(event); }, 60);
    });
    document.addEventListener("keydown", event => { if (event.key === "Escape" && openCard && !draft?.value) close(); });
    document.addEventListener("visibilitychange", () => { if (!document.hidden && !openCard) load().catch(() => {}); });
    addEventListener("resize", placePins);
    new ResizeObserver(placePins).observe(document.body);

    const wanted = new URLSearchParams(location.search).get("comment");
    const comment = comments.find(other => other.id === wanted);
    if (comment) {
        showDone ||= comment.done;
        drawPins();
        setTimeout(() => goTo(comment), 1200); // after the loading curtain
    } else if (!memory.get("comments-seen")) {
        setTimeout(() => { if (!openCard) openPanel(); }, 2500);
    }
}

start().catch(error => { host.remove(); console.error("Comments:", error); });
