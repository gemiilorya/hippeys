// <facebook-phone page="HippeysMeats"></facebook-phone>
// A phone showing a public Facebook page, using Facebook's own feed. The feed
// loads when someone scrolls near it. If Facebook is blocked, a link shows.
// The hot dog (js/dogs.js) drops onto the phone when it comes into view, and
// again on hover or tap. With reduced motion on he just stands there.
const still = matchMedia("(prefers-reduced-motion: reduce)");
const WIDTH = 280, HEIGHT = 560; // same as .phone-screen in css/facebook-phone.css

customElements.define("facebook-phone", class extends HTMLElement {
    connectedCallback() {
        const page = `https://www.facebook.com/${this.getAttribute("page")}`;
        const feed = "https://www.facebook.com/plugins/page.php?" + new URLSearchParams({
            href: page,
            tabs: "timeline",
            width: WIDTH,
            height: HEIGHT,
            small_header: false,
            adapt_container_width: true,
            hide_cover: false,
            show_facepile: false,
        });
        this.innerHTML = `
            <div class="phone-dog" aria-hidden="true">${window.drawHotDog?.("love", 0) ?? ""}</div>
            <div class="phone-screen">
                <a tabindex="-1" aria-hidden="true">
                    <img src="./assets/photos/logo.webp" alt="" width="1842" height="854" loading="lazy">
                    Open Hippey’s on Facebook
                </a>
                <iframe title="Latest posts from Hippey’s Facebook page" loading="lazy" width="${WIDTH}" height="${HEIGHT}"></iframe>
            </div>`;
        this.querySelector("a").href = page;
        this.querySelector("iframe").src = feed;
        if (!still.matches) this.animateDog();
    }

    animateDog() {
        const dog = this.querySelector(".phone-dog");
        const perform = () => {
            if (this.getAnimations({ subtree: true }).some(a => a.playState === "running")) return;
            this.classList.remove("phone-wait", "phone-land");
            dog.classList.remove("hd-go");
            this.getBoundingClientRect(); // restarts the animations
            this.classList.add("phone-land");
            dog.classList.add("hd-go");
        };
        this.classList.add("phone-wait");
        new IntersectionObserver((entries, observer) => {
            if (!entries.some(entry => entry.isIntersecting)) return;
            observer.disconnect();
            perform();
            for (const type of ["mouseenter", "click"]) dog.addEventListener(type, perform);
        }, { threshold: 0.35 }).observe(this);
    }
});
