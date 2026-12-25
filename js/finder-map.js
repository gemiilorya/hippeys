// The street map on Where to Buy. Leaflet (js/vendor) draws it; the streets
// come from OpenStreetMap, whose credit line must stay on the map.
const L = window.L;
const still = matchMedia("(prefers-reduced-motion: reduce)");
const PENNSYLVANIA = [[39.6, -80.6], [42.1, -74.6]];

const pinIcon = () => L.divIcon({
    className: "finder-pin",
    iconSize: [34, 44],
    iconAnchor: [17, 43],
    html: `<svg viewBox="0 0 34 44" aria-hidden="true"><path d="M17 42C17 42 32 26 32 16A15 15 0 0 0 2 16C2 26 17 42 17 42Z" fill="#B4500F" stroke="#fff" stroke-width="2.5"/><circle cx="17" cy="16" r="5.5" fill="#fff"/></svg>`,
});

export function createMap(element, stores, { onChoose, createLinks, placeOf }) {
    const move = { animate: !still.matches };
    const map = L.map(element, {
        scrollWheelZoom: false, // so the page still scrolls over the map
        zoomControl: false,
        maxZoom: 18,
        zoomSnap: 0.5,
        zoomAnimation: !still.matches,
        fadeAnimation: !still.matches,
        markerZoomAnimation: !still.matches,
    });

    map.attributionControl.setPrefix(false);
    L.control.zoom({ position: "bottomright" }).addTo(map);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a> contributors",
    }).addTo(map);
    map.fitBounds(PENNSYLVANIA, { animate: false });
    map.once("click", () => map.scrollWheelZoom.enable());

    const pins = L.markerClusterGroup({
        showCoverageOnHover: false,
        maxClusterRadius: 44,
        animate: !still.matches,
        iconCreateFunction: group => {
            const count = group.getChildCount();
            const size = count < 10 ? 40 : count < 50 ? 46 : 54;
            return L.divIcon({ className: "finder-group", iconSize: [size, size], html: `<span>${count}</span>` });
        },
    }).addTo(map);

    // The list has the same stores as buttons, so the pins stay out of tab order
    const markers = new Map(stores.map(store => {
        const marker = L.marker([store.lat, store.lng], { icon: pinIcon(), keyboard: false, title: store.name });
        marker.on("click", () => {
            onChoose(store);
            land(store);
        });
        return [store, marker];
    }));

    let dog = null;
    let you = null;
    let asked = 0;

    function clear() {
        asked += 1;
        dog?.remove();
        dog = null;
        map.closePopup();
    }

    // The hot dog lands on the pin and the store's details open above him
    function land(store) {
        clear();
        const drawing = window.drawHotDog?.("dance", 0);
        if (drawing) {
            dog = L.marker([store.lat, store.lng], {
                icon: L.divIcon({ className: "finder-dog", iconSize: [0, 0], html: drawing }),
                interactive: false, keyboard: false, zIndexOffset: 1000,
            }).addTo(map);
        }

        const card = document.createElement("div");
        const name = document.createElement("p");
        const address = document.createElement("p");
        name.className = "font-secondary font-bold text-navy pr-5";
        name.textContent = store.name;
        address.textContent = `${store.address}, ${placeOf(store)}`;
        card.append(name, address, createLinks(store));

        L.popup({ offset: [0, drawing ? -82 : -34], maxWidth: 250, minWidth: 220, autoPanPadding: [16, 16], autoPan: true })
            .setLatLng([store.lat, store.lng])
            .setContent(card)
            .openOn(map);
    }

    return {
        element,

        // Picked in the list: go there first, then land
        show(store) {
            clear();
            const mine = asked;
            const marker = markers.get(store);
            if (!pins.hasLayer(marker)) pins.addLayer(marker);
            const arrive = () => { if (mine === asked) land(store); };
            const there = L.latLng(store.lat, store.lng);
            const zoom = Math.max(map.getZoom(), 15);
            if (map.getZoom() === zoom && map.getCenter().distanceTo(there) < 1) return arrive();
            map.once("moveend", arrive);
            if (still.matches) map.setView(there, zoom, { animate: false });
            else map.flyTo(there, zoom, { duration: 1.1 });
        },

        // `view` sets what the map frames; without it, all of Pennsylvania
        showResults(matches, view) {
            clear();
            pins.clearLayers();
            pins.addLayers(matches.map(store => markers.get(store)));
            const bounds = view?.length
                ? L.latLngBounds(view.map(store => [store.lat, store.lng])).pad(0.15)
                : PENNSYLVANIA;
            map.fitBounds(bounds, { maxZoom: 14, paddingTopLeft: [20, 44], paddingBottomRight: [20, 20], ...move });
        },

        showNear(position) {
            clear();
            pins.clearLayers();
            pins.addLayers([...markers.values()]);
            you?.remove();
            you = L.marker(position, {
                icon: L.divIcon({ className: "finder-you", iconSize: [24, 24] }),
                title: "You are here", keyboard: false, zIndexOffset: 900,
            }).addTo(map);
            map.setView(position, 11, move);
        },
    };
}
