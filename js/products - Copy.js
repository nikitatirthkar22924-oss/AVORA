
/* =====================================
   AVORA - PRODUCTS JAVASCRIPT
===================================== */

"use strict";

// AVORA Product Manager
const AVORAProducts = {

    // Get all product cards from the current page
    getAll: function () {
        return Array.from(
            document.querySelectorAll(".product-card")
        );
    },

    // Search products by name
    search: function (searchText) {
        const cards = this.getAll();
        const searchValue = searchText.toLowerCase().trim();

        cards.forEach(card => {
            const text = card.textContent.toLowerCase();

            card.style.display = text.includes(searchValue)
                ? ""
                : "none";
        });
    },

    // Filter products by category
    filter: function (category) {
        const cards = this.getAll();

        cards.forEach(card => {
            const cardCategory = card.dataset.category;

            if (
                category === "all" ||
                category === "" ||
                cardCategory === category
            ) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });
    },

    // Sort products by price
    sort: function (sortType) {
        const containers = document.querySelectorAll(
            ".products-grid, .product-grid"
        );

        containers.forEach(container => {
            const cards = Array.from(
                container.querySelectorAll(".product-card")
            );

            cards.sort((a, b) => {
                const priceA = this.getPrice(a);
                const priceB = this.getPrice(b);

                if (sortType === "low-to-high") {
                    return priceA - priceB;
                }

                if (sortType === "high-to-low") {
                    return priceB - priceA;
                }

                return 0;
            });

            cards.forEach(card => container.appendChild(card));
        });
    },

    // Read price from product card
    getPrice: function (card) {
        const priceElement = card.querySelector(
            ".product-price, [data-price]"
        );

        if (!priceElement) return 0;

        const priceText =
            priceElement.dataset.price || priceElement.textContent;

        return Number(priceText.replace(/[^\d.]/g, "")) || 0;
    },

    // Reset filters
    reset: function () {
        this.getAll().forEach(card => {
            card.style.display = "";
        });
    }
};

// Make product manager available to other JS files
window.AVORAProducts = AVORAProducts;
