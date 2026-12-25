// Live rating and reviews from Google, shown in Google's own box.
// Google does not allow saving Maps reviews, so nothing is stored here.
// The key goes in data-key on #google-reviews in reviews.html. Anyone can see
// it there, so limit it to this website in Google Cloud. Without a working
// key the box stays hidden and the page looks finished.

const box = document.getElementById("google-reviews");
const key = box?.dataset.key.trim();

function loadMaps() {
    return new Promise((resolve, reject) => {
        window.googleReviewsReady = resolve;
        // Google calls this when it refuses the key
        window.gm_authFailure = () => { box.hidden = true; };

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
    request.setAttribute("place", box.dataset.place);
    details.append(
        request,
        document.createElement("gmp-place-rating"),
        document.createElement("gmp-place-reviews"),
    );
    details.addEventListener("gmp-error", () => { box.hidden = true; });

    // Google needs the box on the page to fill it in
    box.hidden = false;
    box.append(details);
}

if (key) {
    showReviews().catch(error => {
        box.hidden = true;
        console.error("Google reviews:", error);
    });
}
