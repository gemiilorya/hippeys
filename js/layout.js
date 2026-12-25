class MainLayout extends HTMLElement {
    connectedCallback() {
        const pageContent = this.innerHTML;

        this.innerHTML = `
            <a href="#main" class="skip-link">Skip to content</a>
            <header>
                <nav id="navbar" class="relative z-50 w-full bg-parchment
                                    transition-colors duration-300 ease-in-out
                                    flex flex-col items-center justify-center">
                    <!-- Contact bar -->
                    <div class="w-full max-w-275 px-4
                                flex flex-wrap items-center justify-center
                                font-secondary text-small-fluid text-center
                                gap-x-5 gap-y-2 py-3">
                        <a href="tel:+17173366577"
                        class="nav-link py-1">
                            Call 717-336-6577
                        </a>
                        <a href="#contact"
                        class="nav-link py-1 uppercase tracking-wider">
                            Contact
                        </a>
                    </div>
                    <!-- Logo -->
                    <a href="./index.html" class="block w-[clamp(160px,22vw,260px)] max-w-[65vw] my-2">
                        <img src="https://denvermeats.com/wp-content/uploads/2026/11/denver_meat_co_hippeys_transparent.png"
                            alt="Denver Meat Co. — Hippey's"
                            width="1842" height="854"
                            class="w-full h-auto">
                    </a>
                    <!-- Desktop navigation -->
                    <div class="hidden md:flex items-stretch
                                w-[95%] lg:w-[85%] xl:w-[75%] 2xl:w-[70%]
                                mx-auto mt-3 mb-5
                                border-y border-navy
                                font-secondary text-nav-fluid text-navy uppercase tracking-wider">
                        <!-- Navigation links -->
                        <div class="flex flex-1 min-w-0 flex-wrap
                                    items-center justify-evenly gap-x-3 gap-y-2 px-3 py-4">
                            <a href="./our-story.html"
                            class="nav-link whitespace-nowrap">
                                Our Story
                            </a>
                            <a href="./how-we-make-it.html"
                            class="nav-link whitespace-nowrap">
                                How We Make It
                            </a>
                            <a href="./products.html"
                            class="nav-link whitespace-nowrap">
                                Our Meats
                            </a>
                            <a href="./recipes.html"
                            class="nav-link whitespace-nowrap">
                                Recipes
                            </a>
                            <a href="./wholesale.html"
                            class="nav-link whitespace-nowrap">
                                For Retailers
                            </a>
                        </div>
                        <!-- Where to Buy button -->
                        <a href="./where-to-buy.html"
                        class="btn btn-nav shrink-0 px-3 lg:px-6 xl:px-8 py-4
                                text-button-fluid whitespace-nowrap">
                            <span class="relative z-10">Where to Buy</span>
                        </a>
                    </div>
                    <!-- Mobile and split-screen navigation -->
                    <details class="group md:hidden w-full mt-3 border-t border-navy/20">
                        <!-- Mobile menu toggle -->
                        <summary class="flex items-center justify-between
                                        w-full px-6 py-4 cursor-pointer
                                        list-none [&::-webkit-details-marker]:hidden
                                        font-secondary text-nav-fluid text-navy uppercase tracking-wider">
                            <span>Menu</span>
                            <!-- Animated hamburger icon -->
                            <span class="relative block w-6 h-5" aria-hidden="true">
                                <span class="absolute left-0 top-0 w-full h-0.5 bg-navy
                                            motion-safe:transition-[top,rotate] duration-300
                                            group-open:top-2 group-open:rotate-45">
                                </span>
                                <span class="absolute left-0 top-2 w-full h-0.5 bg-navy
                                            transition-opacity duration-300
                                            group-open:opacity-0">
                                </span>
                                <span class="absolute left-0 top-4 w-full h-0.5 bg-navy
                                            motion-safe:transition-[top,rotate] duration-300
                                            group-open:top-2 group-open:-rotate-45">
                                </span>
                            </span>
                        </summary>
                        <!-- Mobile navigation links -->
                        <div class="bg-parchment border-t border-navy/20
                                    flex flex-col items-stretch
                                    px-6 pb-6 font-secondary text-nav-fluid text-navy uppercase tracking-wider">
                            <a href="./our-story.html"
                            class="py-3 border-b border-navy/15
                                    nav-link">
                                Our Story
                            </a>
                            <a href="./how-we-make-it.html"
                            class="py-3 border-b border-navy/15
                                    nav-link">
                                How We Make It
                            </a>
                            <a href="./products.html"
                            class="py-3 border-b border-navy/15
                                    nav-link">
                                Our Meats
                            </a>
                            <a href="./recipes.html"
                            class="py-3 border-b border-navy/15
                                    nav-link">
                                Recipes
                            </a>
                            <a href="./wholesale.html"
                            class="py-3 border-b border-navy/15
                                    nav-link">
                                For Retailers
                            </a>
                            <!-- Mobile CTA -->
                            <a href="./where-to-buy.html"
                            class="btn btn-nav w-full mt-5">
                                <span class="relative z-10">Where to Buy</span>
                            </a>
                        </div>
                    </details>
                </nav>
            </header>
            <main id="main" tabindex="-1" class="flex-1 outline-none">
            ${pageContent}
            </main>
            <footer class="bg-navy text-parchment font-body">
                <div class="max-w-7xl mx-auto px-6 lg:px-12 pt-12 pb-8">

                    <!-- Main footer -->
                    <div class="grid grid-cols-1 sm:grid-cols-2
                                lg:grid-cols-[1.3fr_0.9fr_0.7fr_0.8fr]
                                gap-10 lg:gap-12">

                        <!-- Brand statement -->
                        <div class="flex flex-col items-start gap-3">
                            <a href="./index.html" class="w-35 md:w-50 max-w-[70vw]">
                                <img src="https://denvermeats.com/wp-content/uploads/2026/11/denver_meat_co_hippeys_transparent.png"
                                    alt="Denver Meat Co. — Hippey's"
                                    width="1842" height="854" loading="lazy"
                                    class="w-full h-auto">
                            </a>
                            <p class="font-heading text-cream text-2xl text-balance">Smoked with wood. Tied by hand.</p>
                            <p class="text-lg">Smoked over real hickory on Railroad Street in Denver, PA, since 1969.</p>
                        </div>
                        <!-- Contact information -->
                        <div id="contact" class="flex flex-col gap-3">
                            <h2 class="font-secondary text-rust-light text-2xl uppercase">Come visit us</h2>
                            <address class="flex flex-col gap-3 text-lg not-italic">
                                <p>350 Railroad St.<br>Denver, PA 17517</p>
                                <p>
                                    <a href="tel:+17173366577" class="footer-link">717-336-6577</a><br>
                                    <a href="mailto:matt@hippeysmeats.com" class="footer-link">matt@hippeysmeats.com</a>
                                </p>
                            </address>
                        </div>
                        <!-- Explore -->
                        <div class="flex flex-col gap-3">
                            <h2 class="font-secondary text-rust-light text-2xl uppercase">Explore</h2>
                            <!-- TODO: add a Blog link once that page exists -->
                            <ul class="text-lg">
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
                            <h2 class="font-secondary text-rust-light text-2xl uppercase">Areas we serve</h2>
                            <ul class="text-lg">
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
                            <h2 class="font-heading text-navy text-2xl">Be the first to know.</h2>
                            <p class="text-lg">Hear about our next factory sale.</p>
                        </div>
                        <!-- Email form. TODO: needs an action; submitting currently sends nothing -->
                        <form class="flex flex-col gap-1 w-full lg:w-auto">
                            <label for="newsletter-email" class="text-lg">Email address</label>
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
                                        text-navy font-body text-lg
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
                        <a href="https://facebook.com/HippeysMeats" class="footer-link py-1">Facebook</a>
                        <p class="font-secondary text-xl text-rust-light font-bold">#ILoveHippeys</p>
                    </div>

                </div>
            </footer>
        `;

        // Mark the current page in both navigations
        const page = location.pathname.split("/").pop() || "index.html";

        this.querySelectorAll("#navbar .nav-link").forEach(link => {
            if (link.getAttribute("href") === `./${page}`) {
                link.setAttribute("aria-current", "page");
            }
        });
    }
}

customElements.define('main-layout', MainLayout);