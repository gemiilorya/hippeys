
export function createStars(rating, size = 24) {
    const safeRating = Math.max(0, Math.min(5, Number(rating) || 0));
    const percentage = (safeRating / 5) * 100;

    const star = `
        <svg viewBox="0 0 24 24" width="${size}" height="${size}"
            fill="currentColor" aria-hidden="true">
        <path d="M12 2 15.09 8.26 22 9.27
            17 14.14 18.18 21.02 12 17.77
            5.82 21.02 7 14.14 2 9.27
            8.91 8.26Z"/>
        </svg>
    `;

    const stars = Array(5).fill(star).join("");

    return `
        <div class="relative inline-block"
            role="img"
            aria-label="${safeRating.toFixed(1)} out of 5 stars">

        <div class="flex text-gray-300">
            ${stars}
        </div>

        <div class="absolute inset-0 overflow-hidden"
            style="width: ${percentage}%">
            <div class="flex w-max text-amber-500">
            ${stars}
            </div>
        </div>

        </div>
    `;
    }
