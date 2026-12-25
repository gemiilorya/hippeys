// Live rating and reviews from Google, shown in Google's own box on the home
// and reviews pages. Google does not allow saving Maps reviews, so nothing is
// stored here. If Google cannot be reached, the box hides itself.

// This is a test key (100 views a day). Before launch, swap in a key that is
// limited to this website in Google Cloud: anyone can see it here.
const key = "AIzaSyCDUfma3DBZgJtwhqS6Zyq7SXyGHpTa7E8";
const place = "ChIJS47CGqYTxokRfx66lqDxTRw"; // Denver Meat Company

const box = document.getElementById("google-reviews");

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
    request.setAttribute("place", place);
    details.append(
        request,
        document.createElement("gmp-place-rating"),
        document.createElement("gmp-place-reviews"),
    );
    details.addEventListener("gmp-error", () => { box.hidden = true; });

    box.append(details);
}

if (key && box) {
    box.hidden = false; // holds its space so the page does not jump
    // Views are counted, so ask Google only when someone is about to see the box
    new IntersectionObserver((entries, observer) => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        observer.disconnect();
        showReviews().catch(error => {
            box.hidden = true;
            console.error("Google reviews:", error);
        });
    }, { rootMargin: "300px" }).observe(box);
}
