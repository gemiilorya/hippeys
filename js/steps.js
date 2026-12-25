// Plays each step's scene once when it comes into view, and again on hover or tap.
// Without this script, or with reduced motion on, the scenes show finished and still.
const scenes = document.querySelectorAll(".scene");
const stillness = matchMedia("(prefers-reduced-motion: reduce)");

function play(scene) {
    if (stillness.matches) return;
    scene.classList.remove("wait", "play");
    scene.getBoundingClientRect(); // restarts the animations
    scene.classList.add("play");
}

function isPlaying(scene) {
    return scene.getAnimations({ subtree: true }).some(a => a.playState === "running");
}

const observer = new IntersectionObserver(entries => {
    for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        play(target);
    }
}, { rootMargin: "0px 0px -20% 0px", threshold: 0.4 });

for (const scene of scenes) {
    scene.classList.add("wait");
    observer.observe(scene);
    for (const type of ["mouseenter", "click"]) {
        scene.addEventListener(type, () => {
            if (!scene.classList.contains("wait") && !isPlaying(scene)) play(scene);
        });
    }
}
