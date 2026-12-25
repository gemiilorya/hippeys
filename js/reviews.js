
import { createStars } from "./stars.js";

// ==================================================
// DATA SOURCES
// ==================================================

const reviewsUrl = new URL("../data/reviews.json", import.meta.url);

let reviewsPromise;

// Fetch reviews once and share the data
async function fetchReviews() {
    if (!reviewsPromise) {
        reviewsPromise = fetch(reviewsUrl)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Unable to load reviews.");
                }

                return response.json();
            })
            .then(reviews => {
                if (!Array.isArray(reviews)) {
                    throw new Error("Invalid review data.");
                }

                return reviews;
            })
            .catch(error => {
                reviewsPromise = null;
                throw error;
            });
    }

    return reviewsPromise;
}


// ==================================================
// SHARED REVIEW CARD
// ==================================================

function createReviewCard(review) {
    const card = document.createElement("article");

    // Shared card design
    card.className = `
        shrink-0 w-full
        md:w-[calc((100%_-_1.25rem)/2)]
        lg:w-[calc((100%_-_2.5rem)/3)]
        snap-start bg-white
        border border-charcoal/20
        p-6 lg:p-8 flex flex-col
    `;

    card.innerHTML = `
        <!-- Quotation mark -->
        <span
            class="font-heading text-title
                text-rust leading-none"
            aria-hidden="true">
            &ldquo;
        </span>

        <!-- Star rating -->
        <div
            data-rating
            class="text-rust mb-5">
        </div>

        <!-- Review content -->
        <blockquote
            data-review
            class="text-body text-navy
                   leading-relaxed italic grow
                   whitespace-pre-wrap wrap-break-word mb-8">
        </blockquote>

        <!-- Customer information -->
        <div class="flex items-center gap-4
                    border-t border-charcoal/15 pt-5">

            <!-- Customer initials -->
            <div
                data-initials
                aria-hidden="true"
                class="w-12 h-12 shrink-0 rounded-full
                       bg-parchment text-navy
                       font-secondary text-body
                       flex items-center justify-center">
            </div>

            <!-- Customer name and information -->
            <div class="min-w-0 wrap-break-word">
                <h3
                    data-name
                    class="font-secondary text-navy
                           text-body font-bold">
                </h3>

                <p
                    data-product
                    class="text-body text-charcoal/80">
                </p>
            </div>

        </div>
    `;

    // Customer information
    const name = review.name || "";

    // Generate customer initials
    const initials = name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(word => word.charAt(0))
        .join("")
        .toUpperCase();

    // Insert review data
    card.querySelector("[data-name]").textContent =
        name;

    card.querySelector("[data-review]").textContent =
        review.review || "";

    card.querySelector("[data-initials]").textContent =
        initials;

    // Prefer town on the dedicated Reviews page
    card.querySelector("[data-product]").textContent =
        layout === "grid"
            ? review.town || review.product || ""
            : review.product || review.town || "";

    // Generate dynamic fractional stars
    const stars = card.querySelector("[data-rating]");
    const rating = Number(review.rating);

    if (
        review.rating != null &&
        review.rating !== "" &&
        Number.isFinite(rating) &&
        rating >= 0 &&
        rating <= 5
    ) {
        stars.innerHTML = createStars(rating, 22);
    } else {
        stars.hidden = true;
    }

    return card;
}


// ==================================================
// DEDICATED REVIEWS PAGE CAROUSEL
// ==================================================

async function loadReviewGrid() {
    const grid = document.getElementById("review-grid");

    if (!grid) return;

    try {
        const reviews = await fetchReviews();

        grid.replaceChildren();

        // Generate dedicated Reviews page cards
        reviews.forEach(review => {
            const card = createReviewCard(review);

            grid.appendChild(card);
        });

        if (!reviews.length) {
            grid.textContent = "No reviews available yet.";
            return;
        }

        // Enable mouse dragging on desktop
        enableDragScroll(grid);

    } catch (error) {
        console.error("Error loading review grid:", error);

        grid.textContent =
            "Unable to load reviews. Refresh the page to try again.";
    }
}


// ==================================================
// DESKTOP DRAG SCROLL
// ==================================================

function enableDragScroll(container) {
    let isDragging = false;
    let startX = 0;
    let scrollLeft = 0;
    let pointerId = null;

    let previousSnapType = "";
    let previousScrollBehavior = "";

    container.addEventListener("pointerdown", (e) => {
        // Mobile uses native touch scrolling
        if (e.pointerType !== "mouse" || e.button !== 0) {
            return;
        }

        // Do not drag if there is nothing to scroll
        if (container.scrollWidth <= container.clientWidth) {
            return;
        }

        isDragging = true;
        pointerId = e.pointerId;

        startX = e.clientX;
        scrollLeft = container.scrollLeft;

        // Save original styles
        previousSnapType = container.style.scrollSnapType;
        previousScrollBehavior = container.style.scrollBehavior;

        // Temporarily disable snapping and smooth scrolling
        container.style.scrollSnapType = "none";
        container.style.scrollBehavior = "auto";

        container.setPointerCapture(e.pointerId);

        container.classList.remove("cursor-grab");
        container.classList.add("cursor-grabbing");

        e.preventDefault();
    });

    container.addEventListener("pointermove", (e) => {
        if (!isDragging || e.pointerId !== pointerId) return;

        const distance = e.clientX - startX;

        container.scrollLeft = scrollLeft - distance;
    });

    function stopDragging(e) {
        if (!isDragging || e.pointerId !== pointerId) return;

        isDragging = false;

        container.classList.remove("cursor-grabbing");
        container.classList.add("cursor-grab");

        // Restore original scrolling behavior
        container.style.scrollSnapType = previousSnapType;
        container.style.scrollBehavior = previousScrollBehavior;

        if (container.hasPointerCapture(pointerId)) {
            container.releasePointerCapture(pointerId);
        }

        pointerId = null;
    }

    container.addEventListener("pointerup", stopDragging);
    container.addEventListener("pointercancel", stopDragging);
    container.addEventListener("lostpointercapture", stopDragging);
}


// ==================================================
// INITIALIZE PAGE FUNCTIONS
// ==================================================

loadReviewGrid();
