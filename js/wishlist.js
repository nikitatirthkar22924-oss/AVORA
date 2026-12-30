
/* =====================================
   AVORA - WISHLIST SYSTEM
===================================== */

"use strict";

const AVORAWishlist = {

    // Get wishlist from local storage
    getWishlist: function () {
        try {
            return JSON.parse(
                localStorage.getItem("avoraWishlist")
            ) || [];
        } catch (error) {
            return [];
        }
    },

    // Save wishlist
    saveWishlist: function (wishlist) {
        localStorage.setItem(
            "avoraWishlist",
            JSON.stringify(wishlist)
        );

        this.updateCount();
    },

    // Add product to wishlist
    add: function (product) {
        const wishlist = this.getWishlist();

        const exists = wishlist.some(
            item => item.id === product.id
        );

        if (exists) {
            alert("This product is already in your wishlist.");
            return;
        }

        wishlist.push({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            image: product.image || ""
        });

        this.saveWishlist(wishlist);

        alert("Added to your AVORA wishlist!");
        this.render();
    },

    // Remove product
    remove: function (productId) {
        const wishlist = this.getWishlist().filter(
            item => item.id !== productId
        );

        this.saveWishlist(wishlist);
        this.render();
    },

    // Check whether product is in wishlist
    has: function (productId) {
        return this.getWishlist().some(
            item => item.id === productId
        );
    },

    // Update wishlist count
    updateCount: function () {
        const count = this.getWishlist().length;

        document.querySelectorAll(
            "#wishlistCount, .wishlist-count"
        ).forEach(element => {
            element.textContent = count;
        });
    },

    // Clear wishlist
    clear: function () {
        localStorage.removeItem("avoraWishlist");
        this.updateCount();
        this.render();
    },

    // Render wishlist products
    render: function () {
        const container =
            document.getElementById("wishlistProducts");

        if (!container) return;

        const wishlist = this.getWishlist();

        const emptyMessage =
            document.getElementById("wishlistEmpty");

        container.innerHTML = "";

        if (emptyMessage) {
            emptyMessage.style.display =
                wishlist.length === 0 ? "block" : "none";
        }

        wishlist.forEach(item => {

            const card = document.createElement("div");
            card.className = "product-card";

            const image = document.createElement("img");
            image.src = item.image;
            image.alt = item.name;

            const info = document.createElement("div");
            info.className = "product-info";

            const name = document.createElement("h3");
            name.textContent = item.name;

            const price = document.createElement("p");
            price.className = "product-price";
            price.textContent =
                "₹" + item.price.toLocaleString("en-IN");

            const removeButton =
                document.createElement("button");

            removeButton.type = "button";
            removeButton.textContent = "Remove";

            removeButton.addEventListener("click", () => {
                this.remove(item.id);
            });

            info.append(name, price, removeButton);
            card.append(image, info);

            container.appendChild(card);
        });

        this.updateCount();
    }
};

// Global access
window.AVORAWishlist = AVORAWishlist;

// Load wishlist
document.addEventListener("DOMContentLoaded", () => {
    AVORAWishlist.updateCount();
    AVORAWishlist.render();
});
