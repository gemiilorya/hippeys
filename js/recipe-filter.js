document.addEventListener("DOMContentLoaded", () => {

    const buttons = document.querySelectorAll(
        "#recipe-filters [data-filter]"
    );

    const cards = document.querySelectorAll(".recipe-card");
    const noRecipes = document.getElementById("no-recipes");

    function filterRecipes(category) {

        // Switch the active button
        buttons.forEach(button => {
            button.setAttribute(
                "aria-pressed",
                String(button.dataset.filter === category)
            );
        });

        // Filter the recipe cards
        let visibleCount = 0;

        cards.forEach(card => {

            const categories = (card.dataset.category || "")
                .split(/\s+/);

            const isVisible =
                category === "all" ||
                categories.includes(category);

            card.classList.toggle("hidden", !isVisible);

            if (isVisible) visibleCount++;
        });

        // Handle empty results
        if (noRecipes) {
            noRecipes.classList.toggle(
                "hidden",
                visibleCount > 0
            );
        }
    }

    // Listen for button clicks
    buttons.forEach(button => {
        button.addEventListener("click", () => {
            filterRecipes(button.dataset.filter);
        });
    });

    // Display all recipes by default
    filterRecipes("all");

});