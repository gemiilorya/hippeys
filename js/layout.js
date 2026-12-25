class MainLayout extends HTMLElement {
    connectedCallback() {
        const pageContent = this.innerHTML;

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
                        <a href="./recipes.html" class="nav-link inline-flex items-center min-h-11 whitespace-nowrap">Recipes</a>
                        <a href="./our-story.html" class="nav-link inline-flex items-center min-h-11 whitespace-nowrap">Our Story</a>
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
                            Menu
                        </button>
                    </div>
                </div>

                <!-- Phone menu: drops down like a curtain -->
                <dialog id="menu" class="curtain" aria-label="Main menu">
                    <div class="min-h-full flex flex-col px-6 pb-8">
                        <div class="sticky top-0 z-10 -mx-6 px-6 py-3 bg-navy
                                    flex items-center justify-between gap-4">
                            <a href="./index.html" class="w-32 shrink-0">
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
                        <nav aria-label="Main" class="flex flex-col my-auto py-6">
                        <a href="./products.html" class="curtain-link">Our Meats</a>
                        <a href="./how-we-make-it.html" class="curtain-link">How We Make It</a>
                        <a href="./recipes.html" class="curtain-link">Recipes</a>
                        <a href="./our-story.html" class="curtain-link">Our Story</a>
                        <a href="./wholesale.html" class="curtain-link">For Retailers</a>
                        </nav>
                        <div class="flex flex-col gap-3">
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
            ${window.hotDogStage?.() ?? ""}
            <footer class="bg-navy text-parchment font-body">
                <div class="max-w-7xl mx-auto px-6 lg:px-12 pt-12 pb-8">

                    <!-- Main footer -->
                    <div class="grid grid-cols-1 sm:grid-cols-2
                                lg:grid-cols-[1.3fr_0.9fr_0.7fr_0.8fr]
                                gap-10 lg:gap-12">

                        <!-- Brand statement -->
                        <div class="flex flex-col items-start gap-3">
                            <a href="./index.html" class="w-35 md:w-50 max-w-[70vw]">
                                <img src="./assets/photos/logo.webp"
                                    alt="Denver Meat Co. — Hippey's"
                                    width="1842" height="854" loading="lazy"
                                    class="w-full h-auto">
                            </a>
                            <p class="font-heading text-cream text-subhead text-balance">Smoked with wood. Made in Denver, PA.</p>
                            <p class="text-body">Smoked over real hickory on Railroad Street in Denver, PA, since 1969.</p>
                        </div>
                        <!-- Contact information -->
                        <div id="contact" class="flex flex-col gap-3">
                            <h2 class="font-secondary font-bold text-rust-light text-body uppercase tracking-wider">Come visit us</h2>
                            <address class="flex flex-col gap-3 text-body not-italic">
                                <p>350 Railroad St.<br>Denver, PA 17517</p>
                                <p>
                                    <a href="tel:+17173366577" class="footer-link">717-336-6577</a><br class="pointer-coarse:hidden">
                                    <a href="mailto:matt@hippeysmeats.com" class="footer-link wrap-anywhere">matt@hippeysmeats.com</a>
                                </p>
                            </address>
                        </div>
                        <!-- Explore -->
                        <div class="flex flex-col gap-3">
                            <h2 class="font-secondary font-bold text-rust-light text-body uppercase tracking-wider">Explore</h2>
                            <!-- TODO: add a Blog link once that page exists -->
                            <ul class="text-body">
                                <li><a href="./where-to-buy.html" class="footer-link">Where to Buy</a></li>
                                <li><a href="./factory-sale.html" class="footer-link">Factory Sale</a></li>
                                <li><a href="./recipes.html" class="footer-link">Recipes</a></li>
                                <li><a href="./products.html#faq" class="footer-link">FAQs</a></li>
                                <li><a href="./reviews.html" class="footer-link">Reviews</a></li>
                                <li><a href="./wholesale.html" class="footer-link">For Retailers</a></li>
                            </ul>
                        </div>

                        <!-- Areas we serve: link each one once its page exists -->
                        <div class="flex flex-col gap-3">
                            <h2 class="font-secondary font-bold text-rust-light text-body uppercase tracking-wider">Areas we serve</h2>
                            <ul class="text-body">
                                <li>Denver</li>
                                <li>Pittsburgh</li>
                                <li>Philadelphia</li>
                                <li>Baltimore</li>
                                <li>Washington, D.C.</li>
                                <li>New York</li>
                            </ul>
                        </div>

                    </div>

                    <!-- Newsletter -->
                    <div class="bg-cream text-navy border-l-4
                                border-rust px-6 sm:px-8 py-8 mt-12 flex flex-col
                                lg:flex-row items-start lg:items-center
                                justify-between gap-6">

                        <!-- Newsletter copy -->
                        <div class="flex flex-col gap-1">
                            <p class="eyebrow">Straight from the smokehouse</p>
                            <h2 class="font-heading text-navy text-subhead">Be the first to know.</h2>
                            <p class="text-body">Hear about our next factory sale.</p>
                        </div>
                        <!-- Email form. TODO: needs an action; submitting currently sends nothing -->
                        <form class="flex flex-col gap-1 w-full lg:w-auto">
                            <label for="newsletter-email" class="text-body">Email address</label>
                            <div class="flex flex-col sm:flex-row gap-3 sm:gap-0">
                                <input
                                    id="newsletter-email"
                                    type="email"
                                    name="email"
                                    autocomplete="email"
                                    spellcheck="false"
                                    placeholder="name@example.com"
                                    required
                                    class="w-full sm:w-72 min-w-0 px-4 py-3
                                        bg-transparent border border-navy/60
                                        text-navy font-body text-body
                                        placeholder:text-charcoal/75
                                        focus:border-rust transition-colors"
                                >
                                <button type="submit" class="btn btn-accent shrink-0">
                                    <span>Notify me</span>
                                </button>
                            </div>
                        </form>

                    </div>

                    <!-- Copyright and social links -->
                    <!-- TODO: add Privacy Policy, Cookie Policy and Instagram links once their URLs exist -->
                    <div class="mt-8 flex flex-col sm:flex-row
                                justify-between items-center gap-4">
                        <p>© 2026 Denver Meat Co.</p>
                        <a href="https://facebook.com/HippeysMeats" class="footer-link">Facebook</a>
                        <p class="font-secondary text-body text-rust-light font-bold">#ILoveHippeys</p>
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
        window.matchMedia("(min-width: 48rem)").addEventListener("change", event => {
            if (event.matches) menu.close();
        });
    }
}

customElements.define('main-layout', MainLayout);