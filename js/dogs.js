// The hot dogs: a short pratfall on the first page of a visit and between pages, and one dog at work above the footer of every page.
// With reduced motion on there is no curtain, and the dogs stand still.
// Runs before js/layout.js, which places the footer dog.
const calm = matchMedia("(prefers-reduced-motion: reduce)");

const RING = `<path d="M-14 -34C-52 -20-46 40 0 42S52-20 14-34" fill="none" stroke="#5b2c0c" stroke-width="27" stroke-linecap="round"/><path d="M-14 -34C-52 -20-46 40 0 42S52-20 14-34" fill="none" stroke="#A63A1E" stroke-width="19" stroke-linecap="round"/>`;
const FRANK = `<rect x="-46" y="-14" width="92" height="28" rx="14" fill="#C9592B" stroke="#5b2c0c" stroke-width="6"/><path d="M-24 -4h34" stroke="#F0A070" stroke-width="5" stroke-linecap="round"/>`;
const STICK = `<rect x="-50" y="-9" width="100" height="18" rx="9" fill="#8E2B1B" stroke="#5b2c0c" stroke-width="5"/>`;

const arm = d => `<path class="hd-arm" d="${d}"/><path class="hd-arm hd-arm-fill" d="${d}"/>`;
const HOLD = arm("M150 208C122 214 100 226 78 246");
const toss = items => HOLD + items.map((item, i) =>
    `<g transform="translate(${74 - i * 62} ${214 + (i % 2) * 14})"><g class="hd-toss" style="--n:${i}">${item}</g></g>`).join("");
const sign = (text, size) => `<g class="hd-wave"><path d="M66 330V70" stroke="#5b2c0c" stroke-width="13" stroke-linecap="round"/>
    <rect x="-152" y="-22" width="272" height="116" rx="6" fill="#fff" stroke="#5b2c0c" stroke-width="7"/>
    <text x="-16" y="${36 + size * 0.36}" font-size="${size}" class="hd-sign">${text}</text>${arm("M150 208C122 206 92 210 68 222")}</g>`;
const crate = (y, text, n) => `<g class="hd-hop" style="--n:${n}"><rect x="-92" y="${y}" width="170" height="92" rx="4" fill="#D88B51" stroke="#5b2c0c" stroke-width="6"/><rect x="-72" y="${y + 22}" width="130" height="48" fill="#F5EEDF"/><text x="-7" y="${y + 58}" font-size="34" class="hd-sign">${text}</text></g>`;

const MUSTARD = `<ellipse cx="190" cy="474" rx="104" ry="13" fill="#F2B632" stroke="#5b2c0c" stroke-width="5"/>${
    [[-190, -150], [-120, -250], [-20, -200], [90, -260], [170, -140]].map(([x, y]) =>
        `<circle class="hd-splat" cx="190" cy="468" r="13" fill="#F2B632" stroke="#5b2c0c" stroke-width="4" style="--x:${x}px;--y:${y}px"/>`).join("")}`;

// Each act is [behind the dog, in front of the dog]
const HULA = "rx=\"150\" ry=\"34\" fill=\"none\"";
const ACTS = {
    dance: ["", `<g class="hd-wave">${arm("M150 208C122 196 104 164 92 122")}</g>`],
    hula: [
        `<g class="hd-hula"><ellipse cx="232" cy="318" ${HULA} stroke="#5b2c0c" stroke-width="30"/><ellipse cx="232" cy="318" ${HULA} stroke="#A63A1E" stroke-width="21"/></g>`,
        `<g class="hd-hula"><path d="M82 318A150 34 0 0 0 382 318" fill="none" stroke="#5b2c0c" stroke-width="30"/><path d="M82 318A150 34 0 0 0 382 318" fill="none" stroke="#A63A1E" stroke-width="21"/></g><g class="hd-wave">${arm("M150 208C122 196 104 164 92 122")}</g>`,
    ],
    slip: ["", arm("M150 208C126 190 118 160 122 116")],
    juggle: ["", toss([RING, FRANK, STICK])],
    sticks: ["", toss([STICK, STICK, STICK])],
    pan: ["", `<g transform="translate(-10 232)"><g class="hd-toss hd-flip" style="--n:0">${FRANK}</g></g><path d="M-86 252H66Q60 288 28 288H-48Q-80 288-86 252Z" fill="#2A2622"/><path d="M62 262L112 246" stroke="#2A2622" stroke-width="15" stroke-linecap="round"/>${arm("M150 208C134 216 122 230 108 247")}`],
    crates: ["", crate(290, "BEEF", 0) + crate(194, "PORK", 1) + arm("M150 208C126 222 104 250 82 272")],
    year: ["", sign("1969", 84)],
    sale: ["", sign("SALE", 80)],
    here: ["", sign("NEAR YOU", 44)],
    love: ["", `<g class="hd-wave">${arm("M150 208C122 196 104 164 92 122")}</g>` + [0, 1, 2].map(n =>
        `<g transform="translate(${20 - n * 52} ${150 - (n % 2) * 56}) scale(${1 - n * 0.16})"><path class="hd-heart" style="--n:${n}" d="M0 34C-52 0-34-36 0-12 34-36 52 0 0 34Z" fill="#C8102E" stroke="#5b2c0c" stroke-width="6"/></g>`).join("")],
};

const PAGES = {
    "index": ["slip"],
    "products": ["juggle"],
    "ring-bologna": ["hula"],
    "franks": ["pan"],
    "meat-sticks": ["sticks"],
    "how-we-make-it": ["dance"],
    "our-story": ["year"],
    "where-to-buy": ["here"],
    "wholesale": ["crates"],
    "factory-sale": ["sale"],
    "reviews": ["love"],
};

const PARTS = `<svg class="absolute size-0" aria-hidden="true"><defs>
    <clipPath id="hd-clip-body"><path d="M134 0H330V140H316V196L326 200 334 212V384H244V420H196V384H134Z"/></clipPath>
    <clipPath id="hd-clip-cape"><path d="M316 140H512V240H400L326 200 316 196Z"/></clipPath>
    <clipPath id="hd-clip-a"><path d="M96 383H197V462H96Z"/></clipPath>
    <clipPath id="hd-clip-b"><path d="M243 382H304V492H243Z"/></clipPath>
    <image id="hd-img" href="./assets/photos/mascot.webp" width="512" height="512"/>
    <g id="hd-body"><use href="#hd-img" clip-path="url(#hd-clip-body)"/></g>
    <g id="hd-cape"><use href="#hd-img" clip-path="url(#hd-clip-cape)"/></g>
    <g id="hd-a"><use href="#hd-img" clip-path="url(#hd-clip-a)"/></g>
    <g id="hd-b"><use href="#hd-img" clip-path="url(#hd-clip-b)"/></g>
</defs></svg>`;

const drawDog = (act, i) => {
    const [behind, front] = ACTS[act];
    const box = act === "dance" ? "60 -10 450 494" : "-170 -60 690 544";
    return `<svg class="hd" style="--i:${i}" viewBox="${box}">${act === "slip" ? MUSTARD : ""}<g class="hd-walk"><g class="hd-dog ${act === "slip" ? "hd-clumsy" : ""}">
        <use href="#hd-cape" class="hd-cape"/>${behind}<use href="#hd-a" class="hd-leg-a"/><use href="#hd-b" class="hd-leg-b"/><use href="#hd-body"/>${front}
    </g></g></svg>`;
};

// Cloudflare serves pages without ".html", so compare names without it
const pageName = path => path.split("/").pop().replace(/\.html$/, "") || "index";

window.drawHotDog = drawDog; // js/store-map.js
window.hotDogStage = () =>
    `<div class="hd-stage" aria-hidden="true">
        <svg class="hills" viewBox="0 0 1440 200" preserveAspectRatio="none"><path fill="#E6CF9E" d="M0 92C160 34 300 40 470 84S800 20 990 58s300 24 450-20V200H0Z"/><path fill="#DDBF86" d="M0 142c200-54 380-42 560-8s420-62 880-10v76H0Z"/></svg>
        <img class="scene-plant" src="./assets/scenes/plant.webp" alt="" width="1000" height="475" loading="lazy">
        <img class="scene-truck" src="./assets/scenes/truck.webp" alt="" width="458" height="290" loading="lazy">
        ${(PAGES[pageName(location.pathname)] ?? ["dance"]).map(drawDog).join("")}</div>`;

document.body.insertAdjacentHTML("afterbegin", PARTS);

/* Loading curtain: he runs in, slips on the mustard and lands on his face */
function addCurtain(kind) {
    document.querySelector(".hd-curtain")?.remove();
    document.body.insertAdjacentHTML("beforeend", `<div class="hd-curtain hd-${kind}" aria-hidden="true">
        <div class="hd-troupe">${drawDog("slip", 0)}</div></div>`);
    return document.body.lastElementChild;
}

// Session storage can be blocked; then the intro is skipped
const memory = {
    get(key) { try { return sessionStorage.getItem(key); } catch { return "blocked"; } },
    set(key, value) { try { sessionStorage.setItem(key, value); } catch { /* skipped */ } },
};

if (!calm.matches) {
    const first = !memory.get("dogs-intro");
    const arriving = memory.get("dogs-next") === "yes";
    memory.set("dogs-intro", "seen");
    memory.set("dogs-next", "");

    if (first || arriving) {
        const curtain = addCurtain("arrive");
        // Between pages he has already been running on the page before
        const hold = first ? 1150 : 700;
        curtain.classList.toggle("hd-first", first);
        const root = document.documentElement;
        const lift = () => {
            root.classList.remove("hd-wait");
            curtain.classList.add("hd-lift");
        };
        curtain.style.setProperty("--hold", `${hold}ms`); // lifts by itself in CSS too
        root.classList.add("hd-wait"); // page animations wait for the curtain
        setTimeout(lift, hold);
        curtain.addEventListener("click", lift);
        addEventListener("keydown", lift, { once: true });
        addEventListener("wheel", lift, { once: true, passive: true });
        curtain.addEventListener("animationend", event => {
            if (event.target === curtain) curtain.remove();
        });
    }
}

document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (!link || calm.matches || event.defaultPrevented || event.button ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || pageName(url.pathname) === pageName(location.pathname) ||
        /\.(?!html$)\w+$/.test(url.pathname)) return;

    event.preventDefault();
    memory.set("dogs-next", "yes");
    const curtain = addCurtain("leave");
    setTimeout(() => { location.href = url.href; }, 280);
    setTimeout(() => curtain.remove(), 8000); // if the next page never comes
});

// Going back can restore this page exactly as it was left, curtain included
addEventListener("pageshow", event => {
    if (event.persisted) document.querySelector(".hd-curtain")?.remove();
});

/* Footer dogs: perform when seen, and again on hover or tap */
addEventListener("DOMContentLoaded", () => {
    const stage = document.querySelector(".hd-stage");
    if (!stage || calm.matches) return;
    const busy = () => stage.getAnimations({ subtree: true }).some(a => a.playState === "running");
    const perform = () => {
        if (busy()) return;
        stage.classList.remove("hd-offstage", "hd-go");
        stage.getBoundingClientRect(); // restarts the animations
        stage.classList.add("hd-go");
    };
    stage.classList.add("hd-offstage");
    new IntersectionObserver((entries, observer) => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer.disconnect();
        perform();
        for (const type of ["mouseenter", "click"]) stage.addEventListener(type, perform);
    }, { threshold: 0.5 }).observe(stage);
});
