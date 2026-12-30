
/* =====================================
   AVORA - SEARCH SYSTEM
===================================== */

"use strict";

const AVORASearch = {

    // Search products
    search: function (searchText) {

        const cards = document.querySelectorAll(
            ".product-card"
        );

        const query = searchText.toLowerCase().trim();

        cards.forEach(card => {

            const productName =
                card.textContent.toLowerCase();

            const category =
                (card.dataset.category || "").toLowerCase();

            const matches =
                productName.includes(query) ||
                category.includes(query);

            card.style.display = matches ? "" : "none";

        });
    },

    // Connect search input
    init: function () {

        const searchInputs =
            document.querySelectorAll(
                "#searchInput, .search-input"
            );

        searchInputs.forEach(input => {

            input.addEventListener("input", () => {
                this.search(input.value);
            });

        });

        // Clear search
        document.querySelectorAll(
            "#clearSearch, .clear-search"
        ).forEach(button => {

            button.addEventListener("click", () => {

                searchInputs.forEach(input => {
                    input.value = "";
                });

                this.search("");
            });

        });
    }
};

// Global access
window.AVORASearch = AVORASearch;

// Initialize
document.addEventListener("DOMContentLoaded", () => {
    AVORASearch.init();
});
