class MainLayout extends HTMLElement {
    connectedCallback() {
        const pageContent = this.innerHTML;
        // These pages have their own factory sale form, so the footer skips it
        const hasOwnForm = /^(index|factory-sale)?(\.html)?$/.test(location.pathname.split("/").pop());

        this.innerHTML = `
            <a href="#main" class="skip-link">Skip to content</a>
            <header id="navbar" class="sticky top-0 z-50 bg-parchment border-b border-navy/20">
                <div class="max-w-7xl mx-auto px-6 lg:px-12 min-h-(--header-height) py-2
                            flex flex-wrap items-center justify-between gap-x-3 xl:gap-x-8">
                    <!-- Logo -->
                    <a href="./index.html" class="shrink-0">
                        <img src="./assets/photos/logo.webp"
                            alt="Denver Meat Co. — Hippey's"
                            width="1842" height="854"
                            class="w-[min(6rem,26vw)] xs:w-28 lg:w-36 xl:w-41 h-auto">
                    </a>
                    <!-- Desktop navigation -->
                    <nav aria-label="Main"
                        class="hidden lg:flex items-center gap-x-4 xl:gap-x-8 ms-auto
                                font-secondary text-body text-navy">
                        <a href="./products.html" class="nav-link inline-flex items-center min-h-11 whitespace-nowrap">Our Meats</a>
                        <a href="./how-we-make-it.html" class="nav-link inline-flex items-center min-h-11 whitespace-nowrap">How We Make It</a>
                        <a href="./our-story.html" class="nav-link inline-flex items-center min-h-11 whitespace-nowrap">Our Story</a>
                        <a href="./reviews.html" class="nav-link inline-flex items-center min-h-11 whitespace-nowrap">Reviews</a>
                        <a href="./wholesale.html" class="nav-link inline-flex items-center min-h-11 whitespace-nowrap">For Retailers</a>
                        <a href="#contact" class="nav-link inline-flex items-center min-h-11 whitespace-nowrap">Contact</a>
                    </nav>
                    <!-- Main action, then the menu button on phones and tablets -->
                    <div class="flex items-center gap-2 xs:gap-4 font-secondary text-navy">
                        <a href="./where-to-buy.html" class="btn btn-nav min-h-11 max-[22rem]:w-22 px-3 xs:px-5 lg:px-4 xl:px-6 py-2 text-small lg:text-body lg:whitespace-nowrap">
                            <span>Where to Buy</span>
                        </a>
                        <button type="button" id="menu-open"
                            aria-haspopup="dialog" aria-controls="menu"
                            class="lg:hidden inline-flex items-center gap-2 min-h-11 ps-1
                                text-small font-bold cursor-pointer">
                            <svg class="w-6 h-6 shrink-0" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor"
                                stroke-width="2" aria-hidden="true">
                                <path d="M2 5H22M2 12H22M2 19H22"/>
                            </svg>
                            <span class="max-[18rem]:sr-only">Menu</span>
                        </button>
                    </div>
                </div>

                <!-- Phone menu: drops down like a curtain -->
                <dialog id="menu" class="curtain" aria-label="Main menu">
                    <div class="min-h-full flex flex-col px-6 pb-8">
                        <div class="sticky top-0 z-10 -mx-6 px-6 py-3 bg-navy
                                    flex items-center justify-between gap-4">
                            <a href="./index.html" class="w-[min(8rem,36vw)] shrink-0">
                                <img src="./assets/photos/logo.webp"
                                    alt="Denver Meat Co. — Hippey's"
                                    width="1842" height="854"
                                    class="w-full h-auto">
                            </a>
                            <button type="button" id="menu-close" autofocus
                                class="inline-flex items-center gap-2 min-h-12 ps-3
                                    font-secondary text-small uppercase tracking-wider cursor-pointer">
                                Close
                                <svg class="w-6 h-6 shrink-0" viewBox="0 0 24 24"
                                    fill="none" stroke="currentColor"
                                    stroke-width="2" aria-hidden="true">
                                    <path d="M5 5L19 19M19 5L5 19"/>
                                </svg>
                            </button>
                        </div>
                        <nav aria-label="Main" class="curtain-nav">
                        <a href="./products.html" class="curtain-link">Our Meats</a>
                        <a href="./how-we-make-it.html" class="curtain-link">How We Make It</a>
                        <a href="./our-story.html" class="curtain-link">Our Story</a>
                        <a href="./reviews.html" class="curtain-link">Reviews</a>
                        <a href="./wholesale.html" class="curtain-link">For Retailers</a>
                        </nav>
                        <div class="curtain-foot">
                            <a href="./where-to-buy.html" class="btn btn-secondary">
                                <span>Where to Buy</span>
                            </a>
                            <div class="flex flex-wrap justify-between gap-x-6 text-body">
                                <a href="tel:+17173366577" class="footer-link py-2.5">Call 717-336-6577</a>
                                <a href="#contact" class="footer-link py-2.5">Contact</a>
                            </div>
                        </div>
                    </div>
                </dialog>
            </header>
            <main id="main" tabindex="-1" class="flex-1 outline-none">
            ${pageContent}
            </main>
            <!-- Reserved for the WordPress blog: js/blog.js -->
            <latest-posts></latest-posts>
            ${window.hotDogStage?.() ?? ""}
            <footer class="bg-navy text-parchment font-body">
                <div class="max-w-7xl mx-auto px-6 lg:px-12 pt-8 md:pt-10 pb-6">

                    <!-- Main footer -->
                    <div class="grid grid-cols-[auto_minmax(0,1fr)] lg:grid-cols-[1.4fr_0.8fr_1.1fr] gap-x-8 gap-y-8 lg:gap-12">

                        <!-- Brand statement -->
                        <div class="col-span-2 lg:col-span-1 flex items-center lg:items-start gap-4 lg:gap-6">
                            <a href="./index.html" class="w-28 md:w-44 shrink-0">
                                <img src="./assets/photos/logo.webp"
                                    alt="Denver Meat Co. — Hippey's"
                                    width="1842" height="854" loading="lazy"
                                    class="w-full h-auto">
                            </a>
                            <p class="font-heading text-cream text-subhead text-balance min-w-0">Smoked with wood. Made in Denver, PA.</p>
                        </div>
                        <!-- Explore -->
                        <nav aria-label="Footer">
                            <h2 class="font-secondary font-bold text-rust-light text-body uppercase tracking-wider mb-2">Explore</h2>
                            <!-- TODO: add a Blog link once that page exists -->
                            <ul class="text-body">
                                <li><a href="./where-to-buy.html" class="footer-link">Where to Buy</a></li>
                                <li><a href="./factory-sale.html" class="footer-link">Factory Sale</a></li>
                                <li><a href="./products.html#faq" class="footer-link">FAQs</a></li>
                                <li><a href="./reviews.html" class="footer-link">Reviews</a></li>
                                <li><a href="./wholesale.html" class="footer-link">For Retailers</a></li>
                            </ul>
                        </nav>
                        <!-- Contact information -->
                        <div id="contact">
                            <h2 class="font-secondary font-bold text-rust-light text-body uppercase tracking-wider mb-2">Come visit us</h2>
                            <address class="text-body not-italic">
                                <p>350 Railroad St.<br>Denver, PA 17517</p>
                                <p class="mt-2">
                                    <a href="tel:+17173366577" class="footer-link">717-336-6577</a><br class="pointer-coarse:hidden">
                                    <a href="mailto:mattf@hippeysmeats.com" class="footer-link wrap-anywhere">mattf@hippeysmeats.com</a>
                                </p>
                            </address>
                        </div>
                    </div>
${hasOwnForm ? "" : `
                    <!-- Newsletter. TODO: needs an action; submitting currently sends nothing -->
                    <form class="mt-8 pt-6 border-t border-parchment/25 flex flex-col md:flex-row md:items-center justify-between gap-x-10 gap-y-3">
                        <label for="newsletter-email" class="font-heading text-cream text-subhead text-balance">Hear about our next factory sale</label>
                        <span class="flex flex-col xs:flex-row gap-3 xs:gap-0 md:w-[27rem]">
                            <input
                                id="newsletter-email"
                                type="email"
                                name="email"
                                autocomplete="email"
                                spellcheck="false"
                                placeholder="name@example.com"
                                required
                                class="w-full min-w-0 px-4 py-3 bg-cream border border-cream
                                    text-navy font-body text-body placeholder:text-charcoal/75"
                            >
                            <button type="submit" class="btn btn-accent shrink-0">
                                <span>Notify me</span>
                            </button>
                        </span>
                    </form>`}

                    <!-- Areas we serve: link each one once its page exists -->
                    <!-- TODO: add Privacy Policy, Cookie Policy and Instagram links once their URLs exist -->
                    <div class="mt-6 pt-4 border-t border-parchment/25 flex flex-col lg:flex-row justify-between lg:items-center gap-x-8 gap-y-2 text-small">
                        <p>Serving Denver, Pittsburgh, Philadelphia, Baltimore, Washington, D.C. and New York</p>
                        <p class="flex flex-wrap items-center gap-x-5">
                            <span>© 2026 Denver Meat Co.</span>
                            <a href="https://www.facebook.com/HippeysMeats" class="footer-link inline-flex items-center gap-2 min-h-11">
                                <svg class="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.6-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12Z"/></svg>
                                Facebook
                            </a>
                            <span class="font-secondary text-rust-light font-bold">#ILoveHippeys</span>
                        </p>
                    </div>

                </div>
            </footer>
        `;

        // Mark the current page in both navigations
        // Cloudflare serves pages without ".html", so compare names without it
        const page = location.pathname.split("/").pop().replace(/\.html$/, "") || "index";

        this.querySelectorAll("header a").forEach(link => {
            if (link.getAttribute("href") === `./${page}.html`) {
                link.setAttribute("aria-current", "page");
            }
        });

        // Phone menu. showModal() handles Escape, the focus trap and focus return
        const menu = this.querySelector("#menu");

        this.querySelector("#menu-open").addEventListener("click", () => {
            menu.showModal();
        });

        menu.addEventListener("click", event => {
            if (event.target.closest("#menu-close, a")) menu.close();
        });

        // The menu button is gone from this width up, so the menu goes too
        window.matchMedia("(min-width: 64rem)").addEventListener("change", event => {
            if (event.matches) menu.close();
        });
    }
}

customElements.define('main-layout', MainLayout);
import("./blog.js");
import("../comments/comments.js"); // review comments: delete this line to turn them off
