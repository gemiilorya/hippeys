// Live rating and reviews from Google, shown in Google's own box on the home
// and reviews pages. Google does not allow saving Maps reviews, so nothing is
// stored here. If Google cannot be reached, a link takes the place of the box.

// This is a test key (100 views a day). Before launch, swap in a key that is
// limited to this website in Google Cloud: anyone can see it here.
const key = "AIzaSyCDUfma3DBZgJtwhqS6Zyq7SXyGHpTa7E8";
const place = "ChIJS47CGqYTxokRfx66lqDxTRw"; // Denver Meat Company

const box = document.getElementById("google-reviews");

function showLink() {
    box.className = "google-reviews-link";
    box.innerHTML = `<a href="https://www.google.com/maps/place/?q=place_id:${place}" class="btn btn-secondary"><span>Read our reviews on Google</span></a>`;
}

function loadMaps() {
    return new Promise((resolve, reject) => {
        window.googleReviewsReady = resolve;
        // Google calls this when it refuses the key
        window.gm_authFailure = showLink;

        const script = document.createElement("script");
        script.src = "https://maps.googleapis.com/maps/api/js?" + new URLSearchParams({
            key,
            v: "weekly",
            loading: "async",
            callback: "googleReviewsReady",
        });
        script.onerror = () => reject(new Error("Google Maps did not load."));
        document.head.append(script);
    });
}

async function showReviews() {
    await loadMaps();
    await google.maps.importLibrary("places");

    const details = document.createElement("gmp-place-details");
    const request = document.createElement("gmp-place-details-place-request");
    request.setAttribute("place", place);
    details.append(
        request,
        document.createElement("gmp-place-rating"),
        document.createElement("gmp-place-reviews"),
    );
    details.addEventListener("gmp-error", showLink);

    box.append(details);
}

if (key && box) {
    box.hidden = false; // holds its space so the page does not jump
    // Views are counted, so ask Google only when someone is about to see the box
    new IntersectionObserver((entries, observer) => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer.disconnect();
        showReviews().catch(error => {
            showLink();
            console.error("Google reviews:", error);
        });
    }, { rootMargin: "300px" }).observe(box);
}
