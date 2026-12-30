
/* =====================================
   AVORA - SHOPPING CART
===================================== */

"use strict";

const AVORACart = {

    // Get cart from local storage
    getCart: function () {
        try {
            return JSON.parse(
                localStorage.getItem("avoraCart")
            ) || [];
        } catch (error) {
            return [];
        }
    },

    // Save cart
    saveCart: function (cart) {
        localStorage.setItem(
            "avoraCart",
            JSON.stringify(cart)
        );

        this.updateCartCount();
    },

    // Add product to cart
    add: function (product) {
        const cart = this.getCart();

        const existing = cart.find(
            item =>
                item.id === product.id &&
                item.size === product.size &&
                item.color === product.color
        );

        if (existing) {
            existing.quantity += product.quantity || 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: Number(product.price),
                image: product.image || "",
                size: product.size || "",
                color: product.color || "",
                quantity: product.quantity || 1
            });
        }

        this.saveCart(cart);

        alert("Product added to your AVORA cart!");
    },

    // Remove product
    remove: function (productId) {
        const cart = this.getCart().filter(
            item => item.id !== productId
        );

        this.saveCart(cart);
        this.render();
    },

    // Update quantity
    updateQuantity: function (productId, change) {
        const cart = this.getCart();

        const item = cart.find(
            product => product.id === productId
        );

        if (!item) return;

        item.quantity += change;

        if (item.quantity <= 0) {
            this.remove(productId);
            return;
        }

        this.saveCart(cart);
        this.render();
    },

    // Calculate subtotal
    getSubtotal: function () {
        return this.getCart().reduce(
            (total, item) =>
                total + item.price * item.quantity,
            0
        );
    },

    // Calculate total quantity
    getCount: function () {
        return this.getCart().reduce(
            (total, item) => total + item.quantity,
            0
        );
    },

    // Update cart count in navbar
    updateCartCount: function () {
        const countElements = document.querySelectorAll(
            "#cartCount, .cart-count"
        );

        countElements.forEach(element => {
            element.textContent = this.getCount();
        });
    },

    // Clear entire cart
    clear: function () {
        localStorage.removeItem("avoraCart");
        this.updateCartCount();
        this.render();
    },

    // Format price
    formatPrice: function (price) {
        return "₹" + Number(price).toLocaleString("en-IN");
    },

    // Display cart products
    render: function () {
        const container =
            document.getElementById("cartItems");

        if (!container) return;

        const cart = this.getCart();

        container.innerHTML = "";

        if (cart.length === 0) {
            container.innerHTML =
                '<p class="empty-cart-message">Your cart is currently empty.</p>';
        } else {

            cart.forEach(item => {

                const product = document.createElement("div");

                product.className = "cart-item";

                const image = document.createElement("img");
                image.src = item.image;
                image.alt = item.name;

                const details = document.createElement("div");

                const name = document.createElement("h3");
                name.textContent = item.name;

                const price = document.createElement("p");
                price.textContent =
                    this.formatPrice(item.price);

                const quantity = document.createElement("p");
                quantity.textContent =
                    "Quantity: " + item.quantity;

                const removeButton =
                    document.createElement("button");

                removeButton.type = "button";
                removeButton.textContent = "Remove";

                removeButton.addEventListener("click", () => {
                    this.remove(item.id);
                });

                details.append(
                    name,
                    price,
                    quantity,
                    removeButton
                );

                product.append(image, details);

                container.appendChild(product);
            });
        }

        const subtotalElement =
            document.getElementById("cartSubtotal");

        const totalElement =
            document.getElementById("cartTotal");

        if (subtotalElement) {
            subtotalElement.textContent =
                this.formatPrice(this.getSubtotal());
        }

        if (totalElement) {
            totalElement.textContent =
                this.formatPrice(this.getSubtotal());
        }

        this.updateCartCount();
    }
};

// Global access
window.AVORACart = AVORACart;

// Load cart when page opens
document.addEventListener("DOMContentLoaded", () => {
    AVORACart.updateCartCount();
    AVORACart.render();
});
