// "Find Hippey's near you" map: one dot per town in data/stores.json, and the
// hot dog flies between them. Tap the map to send him to the closest town.
// The base drawing is assets/store-map.svg, 640 x 403, with these limits:
const WEST = -80.75, NORTH = 42.35, SCALE = 134.4, WIDTH = 640, HEIGHT = 403;
const squeeze = Math.cos(40.9 * Math.PI / 180);
const PLANT = { lat: 40.2321, lng: -76.137 };
const TOUR = ["Pittsburgh, PA", "Allentown, PA", "Reading, PA"];
const still = matchMedia("(prefers-reduced-motion: reduce)");

// Everything is placed in percent of the map's width, so it scales with it
const place = ({ lat, lng }) => ({
    x: (lng - WEST) * squeeze * SCALE / WIDTH * 100,
    y: (NORTH - lat) * SCALE / WIDTH * 100,
});
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const wait = ms => new Promise(done => setTimeout(done, ms));

async function loadTowns() {
    const response = await fetch(new URL("../data/stores.json", import.meta.url));
    if (!response.ok) throw new Error("Unable to load stores.");
    const towns = new Map();
    for (const store of await response.json()) {
        const name = `${store.city}, ${store.state}`;
        const at = place(store);
        const town = towns.get(name) ?? { name, city: store.city, stores: 0, x: 0, y: 0 };
        town.x += at.x;
        town.y += at.y;
        town.stores += 1;
        towns.set(name, town);
    }
    return [...towns.values()]
        .map(town => ({ ...town, x: town.x / town.stores, y: town.y / town.stores }))
        .filter(({ x, y }) => x > 0 && x < 100 && y > 0 && y < HEIGHT / WIDTH * 100);
}

function drawTowns(map, towns) {
    const home = place(PLANT);
    const dots = towns.map(town => {
        const cx = town.x * WIDTH / 100, cy = town.y * WIDTH / 100;
        // Dots appear outward from the plant
        const delay = Math.round(distance(town, home) * 16);
        return `<circle class="map-dot" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(4 + Math.sqrt(town.stores) * 1.4).toFixed(1)}" style="--wait:${delay}ms"/>`;
    });
    map.insertAdjacentHTML("beforeend", `<svg class="absolute inset-0 size-full" viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true">${dots.join("")}
        <circle cx="${home.x * WIDTH / 100}" cy="${home.y * WIDTH / 100}" r="9" fill="#0F2240" stroke="#F5EEDF" stroke-width="3"/></svg>
        <div class="map-hero" aria-hidden="true"><div class="map-hop">${window.drawHotDog?.("dance", 0) ?? ""}</div></div>`);
}

function setUp(map, towns) {
    const hero = map.querySelector(".map-hero");
    const hop = map.querySelector(".map-hop");
    const caption = map.parentElement.querySelector(".map-caption");
    let at = place(PLANT);
    let flight = 0;

    const spot = ({ x, y }) => `translate(${x}cqw, ${y}cqw)`;
    const say = town => {
        const link = document.createElement("a");
        link.href = `./where-to-buy.html?q=${encodeURIComponent(town.city)}#stores`;
        link.className = "inline-flex items-center min-h-11 font-bold text-navy underline underline-offset-4 decoration-rust";
        link.textContent = `${town.name}: ${town.stores} ${town.stores === 1 ? "store" : "stores"}`;
        caption.replaceChildren(link);
    };

    async function fly(town) {
        const mine = ++flight;
        // A tap mid-flight turns him around from where he is
        const box = map.getBoundingClientRect();
        const now = new DOMMatrix(getComputedStyle(hero).transform);
        at = { x: now.e / box.width * 100, y: now.f / box.width * 100 };
        for (const part of [hero, hop]) part.getAnimations().forEach(a => a.cancel());
        hero.style.transform = spot(town);

        const far = distance(at, town);
        if (!still.matches && far > 0.5) {
            const side = town.x > at.x ? -1 : 1; // his cape trails right, so he faces left
            const lean = Math.min(48, 14 + far);
            const time = { duration: 380 + far * 11, easing: "ease-in-out" };
            hero.classList.add("map-flying");
            hop.style.transform = `scaleX(${side})`;
            hop.animate([
                { transform: `translateY(0) scaleX(${side}) rotate(0deg)` },
                { transform: `translateY(${-4 - far * 0.16}cqw) scaleX(${side}) rotate(${-lean}deg)`, offset: 0.4 },
                { transform: `translateY(0) scaleX(${side}) rotate(0deg)` },
            ], time);
            await hero.animate([{ transform: spot(at) }, { transform: spot(town) }], time).finished.catch(() => {});
            if (mine !== flight) return false;
            hero.classList.remove("map-flying");
        }
        say(town);
        return true;
    }

    async function tour() {
        for (const name of TOUR) {
            const town = towns.find(town => town.name === name);
            if (!town) continue;
            if (!await fly(town)) return;
            const mine = flight;
            await wait(350);
            if (mine !== flight) return;
        }
        caption.append(hint);
    }

    const hint = document.createElement("span");
    hint.className = "block";
    hint.textContent = "The blue dot is our smokehouse in Denver. Tap the map to send him to another town.";

    map.classList.add("cursor-pointer");
    map.addEventListener("click", event => {
        const box = map.getBoundingClientRect();
        const tap = {
            x: (event.clientX - box.left) / box.width * 100,
            y: (event.clientY - box.top) / box.width * 100,
        };
        caption.setAttribute("aria-live", "polite");
        fly(towns.reduce((best, town) => distance(town, tap) < distance(best, tap) ? town : best));
    });

    if (still.matches) {
        const last = towns.find(town => town.name === TOUR.at(-1)) ?? towns[0];
        fly(last).then(() => caption.append(hint));
        return;
    }
    hero.style.transform = spot(at);
    map.classList.add("map-waiting");
    new IntersectionObserver((entries, observer) => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer.disconnect();
        map.classList.replace("map-waiting", "map-open");
        wait(500).then(() => { if (!flight) tour(); });
    }, { threshold: 0.5 }).observe(map);
}

for (const map of document.querySelectorAll(".store-map")) {
    new IntersectionObserver(async (entries, observer) => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer.disconnect();
        try {
            const towns = await loadTowns();
            drawTowns(map, towns);
            setUp(map, towns);
        } catch (error) {
            console.error("Error loading the store map:", error); // the drawing and the search still work
        }
    }, { rootMargin: "600px" }).observe(map);
}
