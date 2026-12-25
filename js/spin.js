// Product wheel on Our Meats and the product pages. data/products.json lists
// the products; <section class="spin" data-page="franks"> shows only that page's.
// The first product is already in the HTML, so the page works before this runs.
const still = matchMedia("(prefers-reduced-motion: reduce)");
const LABELS = { "ring-bologna": "See ring bologna", "franks": "See franks", "meat-sticks": "See meat sticks", "where-to-buy": "Find a store" };
const TURN_EVERY = 3600;
const SPOTS = 8; // a short list goes round more than once to fill the wheel

async function setUp(section) {
    const response = await fetch(new URL("../data/products.json", import.meta.url));
    if (!response.ok) throw new Error("Unable to load products.");
    const page = section.dataset.page;
    const products = (await response.json()).filter(product => !page || product.page === page);
    const find = name => section.querySelector(`.spin-${name}`);
    const [stage, wheel, plate, name, line, link, dog, pause] =
        ["stage", "wheel", "plate", "name", "line", "link", "dog", "pause"].map(find);
    const total = products.length * Math.ceil(SPOTS / products.length);
    const step = 360 / total;
    let spot = 0; // counts on past a full turn, so the wheel never unwinds
    let timer = 0;
    let stopped = still.matches;

    dog.innerHTML = window.drawHotDog?.("dance", 0) ?? "";
    wheel.style.setProperty("--step", `${step}deg`);
    wheel.insertAdjacentHTML("beforeend", Array.from({ length: total }, (_, i) =>
        `<button type="button" tabindex="-1" class="spin-stop" aria-label="${products[i % products.length].name.replace("&", "&amp;")}" style="--n:${i}"><span><img src="./assets/products/${products[i % products.length].id}-thumb.webp" alt=""></span></button>`).join(""));
    const stops = [...wheel.querySelectorAll(".spin-stop")];
    const current = () => ((spot % total) + total) % total;
    const mark = () => stops.forEach((stop, i) => stop.classList.toggle("spin-on", i === current()));
    mark();

    function turn(by) {
        spot += by;
        wheel.style.setProperty("--spot", spot);
        mark();
        const product = products[current() % products.length];
        const photo = new Image(product.width, product.height);
        photo.src = `./assets/products/${product.id}.webp`;
        photo.alt = product.name;
        const old = [...plate.children];
        plate.append(photo);
        name.textContent = product.name;
        line.textContent = product.line;
        if (link) {
            link.href = `./${product.page}.html`;
            link.firstElementChild.textContent = LABELS[product.page];
        }
        if (still.matches) return old.forEach(image => image.remove());

        const side = Math.sign(by);
        for (const image of old) {
            image.alt = "";
            image.animate([{}, { transform: `rotate(${side * -80}deg) scale(0.5)`, opacity: 0 }],
                { duration: 380, easing: "ease-in", fill: "forwards" }).finished.then(() => image.remove());
        }
        photo.animate([{ transform: `rotate(${side * 100}deg) scale(0.4)`, opacity: 0 }, {}],
            { duration: 700, delay: 160, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" });
        line.parentElement.animate([{ transform: "scale(0.86)", opacity: 0 }, {}],
            { duration: 320, delay: 260, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)", fill: "backwards" });
        dog.classList.remove("spin-hello");
        dog.getBoundingClientRect(); // restarts his wave
        dog.classList.add("spin-hello");
    }

    // Turns by itself until someone takes over
    function run(on) {
        clearInterval(timer);
        if (on && !stopped) timer = setInterval(() => turn(1), TURN_EVERY);
    }
    function stop(yes) {
        stopped = yes;
        pause.setAttribute("aria-pressed", yes);
        pause.setAttribute("aria-label", yes ? "Play the wheel" : "Pause the wheel");
        run(!yes);
    }
    function choose(by) {
        if (!by) return;
        stop(true);
        name.parentElement.setAttribute("aria-live", "polite");
        turn(by);
    }

    find("prev").addEventListener("click", () => choose(-1));
    find("next").addEventListener("click", () => choose(1));
    pause.addEventListener("click", () => {
        stop(!stopped);
        if (!stopped) turn(1);
    });
    stops.forEach((button, i) => button.addEventListener("click", () => {
        let by = (i - current() + total) % total;
        if (by > total / 2) by -= total; // the short way round
        choose(by);
    }));

    let from = null;
    stage.addEventListener("pointerdown", event => { from = event.clientX; });
    stage.addEventListener("pointerup", event => {
        const moved = from === null ? 0 : event.clientX - from;
        from = null;
        if (Math.abs(moved) > 40) choose(moved < 0 ? 1 : -1);
    });
    stage.addEventListener("pointercancel", () => { from = null; });
    stage.addEventListener("dragstart", event => event.preventDefault());

    find("controls").hidden = false;
    pause.hidden = still.matches;
    if (still.matches) return;
    let inView = false;
    const sync = () => run(inView && !document.hidden);
    new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); }, { threshold: 0.35 }).observe(stage);
    document.addEventListener("visibilitychange", sync);
}

for (const section of document.querySelectorAll(".spin")) {
    setUp(section).catch(error => console.error("Error loading the product wheel:", error));
}
