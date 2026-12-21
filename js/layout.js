class MainLayout extends HTMLElement {
    connectedCallback() {
        const pageContent = this.innerHTML;

        this.innerHTML = `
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
                        class="hover:text-rust transition-colors duration-300">
                            Call 717-336-6577
                        </a>
                        <a href="./contact.html"
                        class="uppercase hover:text-rust transition-colors duration-300">
                            Contact
                        </a>
                    </div>
                    <!-- Logo -->
                    <a href="/" class="block w-[clamp(160px,22vw,260px)] max-w-[65vw] my-2">
                        <img src="https://denvermeats.com/wp-content/uploads/2026/11/denver_meat_co_hippeys_transparent.png"
                            alt="Denver Meat Co. — Hippey's"
                            class="w-full h-auto">
                    </a>
                    <!-- Desktop navigation -->
                    <div class="hidden md:flex items-stretch
                                w-[95%] lg:w-[85%] xl:w-[75%] 2xl:w-[70%]
                                mx-auto mt-3 mb-5
                                border-y border-navy
                                font-secondary text-nav-fluid text-navy uppercase">
                        <!-- Navigation links -->
                        <div class="flex flex-1 min-w-0 flex-wrap
                                    items-center justify-evenly gap-x-3 gap-y-2 px-3 py-4">
                            <a href="./index.html"
                            class="whitespace-nowrap hover:text-rust transition-colors duration-300">
                                Our Story
                            </a>
                            <a href="./how-we-make-it.html"
                            class="whitespace-nowrap hover:text-rust transition-colors duration-300">
                                How We Make It
                            </a>
                            <a href="./our-meats.html"
                            class="whitespace-nowrap hover:text-rust transition-colors duration-300">
                                Our Meats
                            </a>
                            <a href="./recipes.html"
                            class="whitespace-nowrap hover:text-rust transition-colors duration-300">
                                Recipes
                            </a>
                            <a href="./for-retailers.html"
                            class="whitespace-nowrap hover:text-rust transition-colors duration-300">
                                For Retailers
                            </a>
                        </div>
                        <!-- Where to Buy button -->
                        <a href="./where-to-buy.html"
                        class="relative isolate inline-flex shrink-0
                                items-center justify-center overflow-hidden
                                border border-navy bg-navy
                                px-3 lg:px-6 xl:px-8 py-4
                                font-secondary text-button-fluid text-cream
                                whitespace-nowrap transition-colors duration-300
                                before:absolute before:inset-0 before:z-0
                                before:scale-0 before:bg-cream before:content-['']
                                before:transition-transform before:duration-300
                                hover:text-navy hover:before:scale-100">
                            <span class="relative z-10">Where to Buy</span>
                        </a>
                    </div>
                    <!-- Mobile and split-screen navigation -->
                    <details class="group md:hidden w-full mt-3 border-t border-navy/20">
                        <!-- Mobile menu toggle -->
                        <summary class="flex items-center justify-between
                                        w-full px-6 py-4 cursor-pointer
                                        list-none [&::-webkit-details-marker]:hidden
                                        font-secondary text-nav-fluid text-navy uppercase">
                            <span>Menu</span>
                            <!-- Animated hamburger icon -->
                            <span class="relative block w-6 h-5" aria-hidden="true">
                                <span class="absolute left-0 top-0 w-full h-0.5 bg-navy
                                            transition-all duration-300
                                            group-open:top-2 group-open:rotate-45">
                                </span>
                                <span class="absolute left-0 top-2 w-full h-0.5 bg-navy
                                            transition-opacity duration-300
                                            group-open:opacity-0">
                                </span>
                                <span class="absolute left-0 top-4 w-full h-0.5 bg-navy
                                            transition-all duration-300
                                            group-open:top-2 group-open:-rotate-45">
                                </span>
                            </span>
                        </summary>
                        <!-- Mobile navigation links -->
                        <div class="bg-parchment border-t border-navy/20
                                    flex flex-col items-stretch
                                    px-6 pb-6 font-secondary text-nav-fluid text-navy uppercase">
                            <a href="./index.html"
                            class="py-3 border-b border-navy/15
                                    hover:text-rust transition-colors duration-300">
                                Our Story
                            </a>
                            <a href="./how-we-make-it.html"
                            class="py-3 border-b border-navy/15
                                    hover:text-rust transition-colors duration-300">
                                How We Make It
                            </a>
                            <a href="./our-meats.html"
                            class="py-3 border-b border-navy/15
                                    hover:text-rust transition-colors duration-300">
                                Our Meats
                            </a>
                            <a href="./recipes.html"
                            class="py-3 border-b border-navy/15
                                    hover:text-rust transition-colors duration-300">
                                Recipes
                            </a>
                            <a href="./for-retailers.html"
                            class="py-3 border-b border-navy/15
                                    hover:text-rust transition-colors duration-300">
                                For Retailers
                            </a>
                            <!-- Mobile CTA -->
                            <a href="./where-to-buy.html"
                            class="w-full relative isolate inline-flex items-center justify-center
                                    overflow-hidden border border-navy bg-navy
                                    px-6 py-3 mt-5 font-secondary text-button-fluid text-cream
                                    transition-colors duration-300
                                    before:absolute before:inset-0 before:z-0
                                    before:scale-0 before:bg-cream before:content-['']
                                    before:transition-transform before:duration-300
                                    hover:text-navy hover:before:scale-100">
                                <span class="relative z-10">Where to Buy</span>
                            </a>
                        </div>
                    </details>
                </nav>
            </header>
            <main class="flex-1">
            ${pageContent}
            </main>
            <footer class="bg-navy text-parchment font-body">
                <div class="max-w-7xl mx-auto px-6 lg:px-12 py-5">

                    <!-- Main footer -->
                    <div class="grid grid-cols-1 sm:grid-cols-2
                                lg:grid-cols-[1.3fr_0.9fr_0.7fr_0.8fr]
                                gap-10 lg:gap-12">

                        <!-- Brand statement -->
                        <div class="flex flex-col gap-3">
                        <a href="/" class="w-35 md:w-50 max-w-[70vw] ml-5">
                            <img src="https://denvermeats.com/wp-content/uploads/2026/11/denver_meat_co_hippeys_transparent.png" alt="Denver Meat Co. — Hippey's">
                        </a>
                            <h4 class="font-heading text-cream text-2xl">Smoked with wood. Tied by hand.</h4>
                            <p class="text-lg">Smoked over real hickory on Railroad Street in Denver, PA, since 1969</p>
                            <p class="text-lg text-[#D88B51] font-secondary uppercase">est. 1969 ● denver, pa</p>
                        </div>
                        <!-- Contact information -->
                        <div class="flex flex-col gap-3">
                            <h5 class="font-secondary text-[#D88B51]  text-2xl uppercase">Come Visit Us</h5>
                            <div class="flex flex-col">
                                <p class="text-lg">350 Railroad St.</p>
                                <p class="text-lg">Denver, PA 17517</p>
                            </div>
                            <div class="flex flex-col">
                                <p class="text-lg">717-336-6577</p>
                                <a href="mailto:matt@hippeysmeats.com">
                                    <p class="text-lg">matt@hippeysmeats.com</p>
                                </a>
                            </div>
                        </div>
                        <!-- Explore -->
                        <div class="flex flex-col">
                            <h5 class="font-secondary text-[#D88B51]  text-2xl uppercase mb-3">explore</h5>
                            <a href="">
                                <p class="text-lg">Where to Buy</p>
                            </a>
                            <a href="">
                                <p class="text-lg">Factory Sale</p>
                            </a>
                            <a href="">
                                <p class="text-lg">Recipes</p>
                            </a>
                            <a href="">
                                <p class="text-lg">FAQs</p>
                            </a>
                            <a href="">
                                <p class="text-lg">Blog</p>
                            </a>
                            <a href="">
                                <p class="text-lg">Reviews</p>
                            </a>
                            <a href="">
                                <p class="text-lg">For Retailers</p>
                            </a>
                        </div>    

                        <!-- Areas we serve -->
                        <div class="flex flex-col">
                            <h5 class="font-secondary text-[#D88B51]  text-2xl uppercase mb-3">Areas We Serve</h5>
                            <a href="">
                                <p class="text-lg">Denver</p>
                            </a>
                            <a href="">
                                <p class="text-lg">Pittsburgh</p>
                            </a>
                            <a href="">
                                <p class="text-lg">Philadelphia</p>
                            </a>
                            <a href="">
                                <p class="text-lg">Baltimore</p>
                            </a>
                            <a href="">
                                <p class="text-lg">Washington, D.C.</p>
                            </a>
                            <a href="">
                                <p class="text-lg">New York</p>
                            </a>
                        </div>  

                    </div>

                    <!-- Newsletter -->
                    <div class="border-t border-parchment/20 mt-12 pt-8">

                        <div class="bg-cream text-navy border-l-4
                                    border-rust px-8 pt-5 pb-8 flex flex-col
                                    lg:flex-row items-start lg:items-center
                                    justify-between gap-6">

                            <!-- Newsletter copy -->
                            <div class="flex flex-col">
                                <p class="text-lg text-rust font-secondary uppercase">straight from the smokehouse</p>
                                <h4 class="font-heading text-navy text-2xl">Be the first to know.</h4>
                                <p class="text-lg">Hear about our next factory sale.</p>
                            </div>
                            <!-- Email form -->
                            <form class="flex flex-col sm:flex-row w-full lg:w-auto">
                                <input
                                    type="email"
                                    name="email"
                                    aria-label="Email address"
                                    autocomplete="email"
                                    placeholder="Enter your email address"
                                    required
                                    class="w-full sm:w-72 px-4 py-3
                                        bg-transparent border border-navy/50
                                        text-navy font-body text-lg
                                        placeholder:text-charcoal/60
                                        focus:outline-none focus:border-rust
                                        transition-colors"
                                />
                                <button
                                    type="submit"
                                    class="relative isolate inline-flex items-center justify-center
                                            overflow-hidden border border-rust bg-rust
                                            px-8 py-3 font-secondary font-bold text-xl
                                            text-cream whitespace-nowrap cursor-pointer
                                            transition-colors duration-300
                                            before:absolute before:inset-0 before:z-0
                                            before:scale-0 before:bg-navy before:content-['']
                                            before:transition-transform before:duration-300
                                            hover:border-navy hover:text-cream
                                            hover:before:scale-100">
                                    <span class="relative z-10">Notify Me &rarr;</span>
                                </button>
                            </form>

                        </div>

                    </div>

                    <!-- Copyright, policies and social links -->
                    <div class="border-t border-parchment/20 mt-8 pt-6
                                flex flex-col lg:flex-row
                                justify-between items-center gap-4
                                text-sm">

                        <!-- Copyright -->
                        <p>© 2026 Denver Meat Co.</p>
                        <!-- Policies -->
                        <div class="flex gap-5">
                            <a href="" class="hover:text-[#D88B51]">Privacy Policy</a>
                            <a href="" class="hover:text-[#D88B51]">Cookie Policy</a>
                        </div>
                        <!-- Social links -->
                        <div class="flex gap-5">
                            <a href="" class="hover:text-[#D88B51]">Facebook</a>
                            <a href="" class="hover:text-[#D88B51]">Instagram</a>
                        </div>

                        <p class="text-xl text-[#D88B51] font-bold">#ILoveHippeys</p>
                    </div>

                </div>
            </footer>
        `;
    }
}

customElements.define('main-layout', MainLayout);