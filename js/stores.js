// Store finder on the Where to Buy page: a search, a list and a map that show
// the same stores. The map is in js/finder-map.js; without it the list still works.
// data/stores.json is sorted by distance from the plant in Denver, PA.

import { createMap } from "./finder-map.js";

const PAGE_SIZE = 12;
const ZIP_RADIUS = 25; // miles
const storesUrl = new URL("../data/stores.json", import.meta.url);

const form = document.getElementById("store-search");
const input = document.getElementById("store-query");
const locateButton = document.getElementById("store-locate");
const status = document.getElementById("store-status");
const list = document.getElementById("store-list");
const moreButton = document.getElementById("store-more");

let stores = [];
let position = null;
let shown = PAGE_SIZE;
let map = null;
let chosen = null;

// "Weaver’s", "weaver's" and "weavers" should all match
function normalize(text) {
    return text
        .toLowerCase()
        .replace(/['’‘.]/g, "")
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
}

function milesBetween(a, b) {
    const rad = degrees => degrees * Math.PI / 180;
    const h =
        Math.sin(rad(b.lat - a.lat) / 2) ** 2 +
        Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) *
        Math.sin(rad(b.lng - a.lng) / 2) ** 2;

    return 2 * 3959 * Math.asin(Math.sqrt(h));
}

function findStores(query) {
    const text = normalize(query);

    if (!text) return { matches: stores, nearby: false };

    // A ZIP lists the stores around it: the middle of that ZIP's own stores,
    // or of its postal area (first three digits), stands in for its location
    if (/^\d{5}$/.test(text)) {
        const exact = stores.filter(store => store.zip === text);
        const area = exact.length
            ? exact
            : stores.filter(store => store.zip.startsWith(text.slice(0, 3)));

        if (!area.length) return { matches: [], nearby: true };

        const middle = {
            lat: area.reduce((sum, store) => sum + store.lat, 0) / area.length,
            lng: area.reduce((sum, store) => sum + store.lng, 0) / area.length
        };

        return {
            matches: stores
                .map(store => ({ store, miles: milesBetween(middle, store) }))
                .filter(({ store, miles }) => miles <= ZIP_RADIUS || area.includes(store))
                .sort((a, b) => a.miles - b.miles)
                .map(({ store }) => store),
            nearby: true
        };
    }

    const words = text.split(" ");
    const matches = stores.filter(store =>
        words.every(word => store.searchText.includes(word))
    );

    // Stores in the town itself come before streets with the same name
    const inTown = store => normalize(store.city).startsWith(text);

    return {
        matches: [
            ...matches.filter(inTown),
            ...matches.filter(store => !inTown(store))
        ],
        nearby: false
    };
}

function createLink(label, href, storeName) {
    const link = document.createElement("a");

    link.href = href;
    link.textContent = label;
    link.setAttribute("aria-label", `${label}, ${storeName}`);
    link.className = "inline-flex items-center min-h-11 underline underline-offset-4 decoration-rust hover:decoration-2";

    return link;
}

const placeOf = store => [`${store.city}, ${store.state}`, store.zip].filter(Boolean).join(" ");

function createStoreLinks(store) {
    const links = document.createElement("div");

    links.className = "flex flex-wrap gap-x-6 font-secondary text-body text-navy";

    if (store.phone) {
        links.append(createLink(
            store.phone,
            `tel:+1${store.phone.replaceAll("-", "")}`,
            store.name
        ));
    }

    links.append(createLink(
        "Directions",
        "https://www.google.com/maps/dir/?api=1&destination=" +
            encodeURIComponent(`${store.name}, ${store.address}, ${placeOf(store)}`),
        store.name
    ));

    return links;
}

function createStoreRow(store) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    const name = document.createElement("span");
    const address = document.createElement("span");

    button.type = "button";
    name.className = "block font-secondary font-bold text-navy";
    address.className = "block";
    name.textContent = store.name;
    address.textContent = `${store.address}, ${placeOf(store)}`;
    button.append(name, address);

    if (position) {
        const miles = milesBetween(position, store);
        const away = document.createElement("span");

        away.className = "block";
        away.textContent = miles < 1 ? "Less than 1 mile away" : `About ${Math.round(miles)} mi away`;
        button.append(away);
    }

    button.addEventListener("click", () => {
        choose(store);
        map?.show(store);
        map?.element.scrollIntoView({ block: "nearest" });
    });

    item.append(button, createStoreLinks(store));
    item.store = store;
    if (store === chosen) button.setAttribute("aria-current", "true");

    return item;
}

// Highlights the store in the list, whether it was picked there or on the map
function choose(store) {
    chosen = store;

    const matches = findStores(input.value.trim()).matches;

    if (matches.indexOf(store) >= shown) {
        shown = matches.indexOf(store) + 1;
        render();
    }

    for (const item of list.children) {
        const button = item.querySelector("button");

        if (item.store !== store) {
            button.removeAttribute("aria-current");
            continue;
        }

        button.setAttribute("aria-current", "true");

        // Scrolls only the list, never the page
        const panel = list.parentElement;
        if (panel.scrollHeight > panel.clientHeight) {
            panel.scrollTop = item.offsetTop - panel.offsetTop - 16;
        }
    }
}

function render() {
    const query = input.value.trim();
    const { matches, nearby } = findStores(query);
    const visible = matches.slice(0, shown);

    list.replaceChildren(...visible.map(createStoreRow));
    moreButton.hidden = visible.length >= matches.length;

    if (!matches.length) {
        const orderLink = document.createElement("a");

        orderLink.href = "#order-online";
        orderLink.textContent = "order online";
        orderLink.className = "inline-flex items-center min-h-11 underline underline-offset-4";

        status.replaceChildren(
            `No stores found for “${query}”. Try a nearby town, or `,
            orderLink,
            "."
        );
        return;
    }

    const order = position ? "closest to you first" : "closest to Denver, PA first";
    const total = `${matches.length} ${matches.length === 1 ? "store" : "stores"}`;
    const count = visible.length < matches.length
        ? `${visible.length} of ${total}`
        : total;

    if (nearby) {
        status.textContent = `Showing ${count} near ${query}.`;
    } else if (query) {
        status.textContent = `Showing ${count} for “${query}”.`;
    } else {
        status.textContent = `Showing ${count}, ${order}.`;
    }
}

function showOnMap() {
    const query = input.value.trim();
    const { matches } = findStores(query);
    // A town's own stores set the view; streets that share its name do not
    const town = normalize(query);
    const inTown = matches.filter(store => normalize(store.city).startsWith(town));

    map?.showResults(matches, query ? (inTown.length ? inTown : matches) : null);
}

function locate() {
    const failed = () => {
        locateButton.removeAttribute("aria-disabled");
        status.textContent = "We couldn’t get your location. Search by town or ZIP instead.";
    };

    if (locateButton.getAttribute("aria-disabled") === "true") return;
    if (!navigator.geolocation) return failed();

    locateButton.setAttribute("aria-disabled", "true");
    status.textContent = "Finding stores near you…";

    // The location stays in the browser; it is only used to sort the list
    navigator.geolocation.getCurrentPosition(({ coords }) => {
        position = { lat: coords.latitude, lng: coords.longitude };
        stores.sort((a, b) => milesBetween(position, a) - milesBetween(position, b));
        input.value = "";
        shown = PAGE_SIZE;
        chosen = null;
        locateButton.removeAttribute("aria-disabled");
        render();
        map?.showNear(position);
    }, failed, { timeout: 10000, maximumAge: 300000 });
}

async function start() {
    try {
        const response = await fetch(storesUrl);

        if (!response.ok) throw new Error("Unable to load stores.");

        stores = await response.json();
        stores.forEach(store => {
            store.searchText = normalize(
                [store.name, store.address, store.city, store.state, store.zip].join(" ")
            );
        });
    } catch (error) {
        console.error("Error loading stores:", error);
        form.hidden = true;
        status.textContent = "Unable to load the store list. Refresh the page, or call us at 717-336-6577.";
        return;
    }

    // "Find a store" on other pages sends the town here
    input.value = new URLSearchParams(location.search).get("q") ?? "";

    let typing = 0;

    input.addEventListener("input", () => {
        shown = PAGE_SIZE;
        chosen = null;
        list.parentElement.scrollTop = 0;
        render();
        clearTimeout(typing);
        typing = setTimeout(showOnMap, 350); // the map waits for a pause in typing
    });

    // Results update while typing; this puts the phone keyboard away
    form.addEventListener("submit", event => {
        event.preventDefault();
        input.blur();
    });

    locateButton.addEventListener("click", locate);

    moreButton.addEventListener("click", () => {
        const firstNew = shown;

        shown += PAGE_SIZE;
        render();
        list.children[firstNew]?.querySelector("button")?.focus();
    });

    try {
        map = createMap(document.getElementById("store-map"), stores, { onChoose: choose, createLinks: createStoreLinks, placeOf });
    } catch (error) {
        console.error("Error loading the map:", error);
        document.getElementById("store-map").hidden = true;
    }

    render();
    showOnMap();
}

if (form) start();
