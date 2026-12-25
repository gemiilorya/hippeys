// <latest-posts></latest-posts>: the three newest blog posts, above the footer
// of every page (placed once, in js/layout.js).
//
// Reserved for WordPress. It takes no space until WORDPRESS is filled in, for
// example "https://denvermeats.com". To see it before then, add ?blog=preview
// to any page address: it shows the posts from the current denvermeats.com.
const WORDPRESS = "";
const PREVIEW = "https://denvermeats.com";

const preview = new URLSearchParams(location.search).get("blog") === "preview";
const site = WORDPRESS || (preview ? PREVIEW : "");
const month = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" });

// WordPress sends titles as HTML, such as "Hippey&#8217;s"
const plain = html => new DOMParser().parseFromString(html, "text/html").body.textContent;

async function newestPosts() {
    const response = await fetch(`${site}/wp-json/wp/v2/posts?per_page=3&_embed=wp:featuredmedia`);
    if (!response.ok) throw new Error(`WordPress answered ${response.status}.`);
    return response.json();
}

function card(post) {
    const link = document.createElement("a");
    link.className = "post group";
    link.href = post.link;
    link.innerHTML = `
        <img alt="" width="600" height="400" loading="lazy">
        <span class="post-text">
            <span class="text-small"></span>
            <strong class="post-title"></strong>
        </span>`;
    const photo = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
    if (photo) link.querySelector("img").src = photo;
    else link.querySelector("img").remove();
    link.querySelector(".text-small").textContent = month.format(new Date(post.date));
    link.querySelector(".post-title").textContent = plain(post.title.rendered);
    return link;
}

customElements.define("latest-posts", class extends HTMLElement {
    async connectedCallback() {
        if (!site) return;
        try {
            const posts = await newestPosts();
            if (!posts.length) return;
            this.innerHTML = `
                <section class="bg-cream py-8 lg:py-10" aria-labelledby="blog-title">
                    <div class="max-w-7xl mx-auto px-6 lg:px-12">
                        <div class="flex flex-wrap items-center justify-between gap-x-6 mb-5 md:mb-6">
                            <h2 id="blog-title" class="font-heading text-headline leading-tight text-navy">From the blog</h2>
                            <a href="${site}/blog" class="inline-flex items-center min-h-11 text-body text-navy underline decoration-rust underline-offset-4">See all posts</a>
                        </div>
                        <div class="posts"></div>
                    </div>
                </section>`;
            this.querySelector(".posts").append(...posts.map(card));
        } catch (error) {
            console.error("Blog posts:", error); // the section stays away
        }
    }
});
