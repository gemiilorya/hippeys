// Moves the product photos. Plain timers and observers, so it also works on
// phones without scroll-linked CSS animations. Reduced motion: nothing runs.
// Runs after js/layout.js, which rebuilds the page content.
const still = matchMedia("(prefers-reduced-motion: reduce)");

const MOVES = {
    swing: [0, 9, -7, 5, -3, 0].map(deg => ({ transform: `rotate(${deg}deg)` })),
    roll: ["none", "translateX(-9%) rotate(-10deg)", "translateX(6%) rotate(7deg)", "rotate(-2deg)", "none"]
        .map(transform => ({ transform })),
    drop: ["none", "translateY(-12%) rotate(-3deg)", "none", "translateY(-5%) rotate(2deg)", "none"]
        .map(transform => ({ transform })),
};

function moveAgain(group) {
    if (still.matches) return;
    for (const photo of group.querySelectorAll("[data-move]")) {
        if (photo.getAnimations().some(a => a.timeline === document.timeline && a.playState === "running")) continue;
        photo.animate(MOVES[photo.dataset.move], { duration: 1400, easing: "ease-in-out" });
    }
}

if (!still.matches) {
    // Cards and flavor photos: arrive when first seen, move again on every return
    const seen = new WeakSet();
    const observer = new IntersectionObserver(entries => {
        for (const { isIntersecting, target } of entries) {
            if (!isIntersecting) continue;
            // On phones the plate's entrance can end before it is scrolled to
            if (seen.has(target) || target.matches(".plate")) moveAgain(target);
            seen.add(target);
            target.classList.remove("move-wait");
            target.classList.add("move-in");
        }
    }, { threshold: 0.3 });

    for (const group of document.querySelectorAll(".pop, .photo, .plate, .print, .scroll, .tags, .road")) {
        if (!group.matches(".plate")) group.classList.add("move-wait");
        observer.observe(group);
        group.addEventListener("pointerenter", () => moveAgain(group));
        group.addEventListener("click", () => moveAgain(group));
    }

    // Smokehouse rings: a nudge or a tap sets one swinging again
    for (const ring of document.querySelectorAll(".bologna:not(.bologna-still)")) {
        const nudge = () => {
            if (ring.getAnimations().some(a => a.playState === "running")) return;
            ring.animate([0, 3.5, -2.6, 1.6, -0.8, 0].map(deg => ({ transform: `rotate(${deg}deg)` })), { duration: 2400, easing: "ease-in-out" });
        };
        ring.addEventListener("pointerenter", nudge);
        ring.addEventListener("click", nudge);
    }

    // The plate leans toward the mouse
    if (matchMedia("(hover: hover)").matches) {
        for (const plate of document.querySelectorAll(".plate")) {
            const area = plate.closest("section");
            area.addEventListener("pointermove", event => {
                const box = area.getBoundingClientRect();
                const x = (event.clientX - box.left) / box.width - 0.5;
                const y = (event.clientY - box.top) / box.height - 0.5;
                plate.style.transform = `perspective(900px) rotateX(${-y * 14}deg) rotateY(${x * 18}deg)`;
            });
            area.addEventListener("pointerleave", () => { plate.style.transform = ""; });
        }
    }
}
