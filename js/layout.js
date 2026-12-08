class MainLayout extends HTMLElement {
    connectedCallback() {
        const pageContent = this.innerHTML;

        this.innerHTML = `
            <header>
                <nav id="navbar" class="top-0 left-0 z-50 w-full bg-parchment transition-colors duration-300 ease-in-out flex flex-col items-center justify-center gap-2 md:gap-3">
                    <div class="w-full max-w-275 flex font-secondary text-xs md:text-xl items-center justify-center text-center gap-3 md:gap-5 py-3">
                        <h4>Call 717-336-6577</h4>
                        <h4 class="hover:text-rust uppercase">Contact</h4>
                    </div>
                    <a href="/" class="w-50 md:w-65 max-w-[70vw]">
                        <img src="https://denvermeats.com/wp-content/uploads/2026/11/denver_meat_co_hippeys_transparent.png" alt="Denver Meat Co. — Hippey's">
                    </a>
                    <div class="mobile-nav-links flex items-center justify-center text-sm md:*:text-xl font-secondary uppercase gap-3 md:gap-5 mx-auto w-[90%] min-w-0 mb-5">
                        <div class="menu flex text-center gap-5">
                            <a href="./index.html" class="hover:text-rust">
                                <h3>Our Story</h3>
                            </a>
                            <a href="./how-we-make-it.html" class="hover:text-rust">
                                <h3>How We Make It</h3>
                            </a>
                            <a href="./our-meats.html" class="hover:text-rust">
                                <h3>Our Meats</h3>
                            </a>
                            <a href="./recipes.html" class="hover:text-rust">
                                <h3>Recipes</h3>
                            </a>
                            <a href="./for-retailers.html" class="hover:text-rust">
                                <h3>For Retailers</h3>
                            </a>
                        </div>
                        <a href="" class="w-fit relative isolate flex overflow-hidden border border-navy bg-navy px-2 py-4 font-secondary text-xs text-white transition-colors duration-300 md:text-xl before:absolute before:inset-0 before:z-0 before:scale-0 before:bg-white before:content-[''] before:transition-transform before:duration-300 hover:border-white hover:text-navy hover:before:scale-100">
                            <span class="relative z-10">Where to Buy</span>
                        </a>
                    </div>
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
                                    class="bg-rust text-cream px-6 py-3
                                        font-secondary font-bold text-lg
                                        whitespace-nowrap cursor-pointer
                                        hover:bg-navy transition-colors duration-200">
                                    Notify Me &rarr;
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