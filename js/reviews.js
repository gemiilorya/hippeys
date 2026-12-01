
const container = document.getElementById("reviews-container");
const template = document.getElementById("review-template");
const prevButton = document.getElementById("review-prev");
const nextButton = document.getElementById("review-next");
const status = document.getElementById("reviews-status");

import { createStars } from "./stars.js";

async function loadRating() {
    try {
        const response = await fetch("/data/rating.json");

        if (!response.ok) {
        throw new Error("Failed to load rating");
        }

        const data = await response.json();

        document.getElementById("rating-summary").innerHTML = `
        <div class="flex flex-col items-center gap-3">
            <div class="flex items-center gap-4">
            <span class="text-5xl font-heading text-navy">
                ${Number(data.rating).toFixed(1)}
            </span>
            ${createStars(data.rating, 28)}
            </div>

            <p class="text-rust font-secondary text-lg mt-5">
            From ${Number(data.totalReviews).toLocaleString()}
            Google reviews
            </p>
        </div>
        `;

        const googleLink =
        document.getElementById("google-review-link");

        googleLink.href = data.googleReviewUrl;

    } catch (error) {
        console.error(error);
    }
}

loadRating();


// Load reviews from JSON
async function loadReviews() {
    try {
        const response = await fetch("./data/reviews.json");

        if (!response.ok) {
            throw new Error("Unable to load reviews.");
        }

        const reviews = await response.json();

        if (!Array.isArray(reviews)) {
            throw new Error("Invalid review data.");
        }

        container.replaceChildren();

        // Generate a card for every review
        reviews.forEach(review => {

            const card = template.content.cloneNode(true);

            const rating = Math.min(
                5,
                Math.max(1, Math.round(Number(review.rating) || 1))
            );

            // Generate customer initials
            const initials = review.name
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map(word => word.charAt(0))
                .join("")
                .toUpperCase();

            // Insert review data
            card.querySelector("[data-name]").textContent =
                review.name;

            card.querySelector("[data-product]").textContent =
                review.product;

            card.querySelector("[data-review]").textContent =
                review.review;

            card.querySelector("[data-initials]").textContent =
                initials;

            // Generate star rating
            const stars = card.querySelector("[data-rating]");

            stars.textContent =
                "★".repeat(rating) + "☆".repeat(5 - rating);

            stars.setAttribute(
                "aria-label",
                `${rating} out of 5 stars`
            );

            // Display the card
            container.appendChild(card);
        });

        status.textContent = reviews.length
            ? ""
            : "No reviews available yet.";

        updateButtons();

    } catch (error) {
        container.replaceChildren();
        status.textContent = "Customer reviews are currently unavailable.";
        console.error("Error loading reviews:", error);
        updateButtons();
    }
}

// Calculate the width of one card, including the gap
function getScrollAmount() {
    const card = container.firstElementChild;

    if (!card) return container.clientWidth;

    const gap = parseFloat(
        getComputedStyle(container).columnGap
    ) || 0;

    return card.getBoundingClientRect().width + gap;
}

// Update navigation button states
function updateButtons() {
    prevButton.disabled = container.scrollLeft <= 1;

    nextButton.disabled =
        container.scrollLeft + container.clientWidth
        >= container.scrollWidth - 1;
}

// Previous review
prevButton.addEventListener("click", () => {
    container.scrollBy({
        left: -getScrollAmount()
    });
});

// Next review
nextButton.addEventListener("click", () => {
    container.scrollBy({
        left: getScrollAmount()
    });
});

container.addEventListener("scroll", updateButtons);
window.addEventListener("resize", updateButtons);

updateButtons();
loadReviews();
