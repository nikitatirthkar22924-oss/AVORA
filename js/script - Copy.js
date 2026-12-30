
/* =====================================
   AVORA - MAIN JAVASCRIPT
===================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* =================================
       1. MOBILE HAMBURGER MENU
    ================================= */

    const hamburger = document.getElementById("hamburger");
    const navLinks = document.querySelector(".nav-links");

    if (hamburger && navLinks) {

        hamburger.addEventListener("click", () => {

            navLinks.classList.toggle("active");

            const isOpen =
                navLinks.classList.contains("active");

            hamburger.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                hamburger.setAttribute("aria-expanded", "false");
            });

        });
    }


    /* =================================
       2. NAVBAR SCROLL EFFECT
    ================================= */

    const header = document.querySelector(".site-header");

    function updateNavbar() {

        if (!header) return;

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", updateNavbar);
    updateNavbar();


    /* =================================
       3. WELCOME ANIMATION
    ================================= */

    const welcomeScreen =
        document.querySelector(".welcome-screen");

    if (welcomeScreen) {

        setTimeout(() => {
            welcomeScreen.classList.add("hide");
        }, 2200);

        setTimeout(() => {
            welcomeScreen.style.display = "none";
        }, 3100);
    }


    /* =================================
       4. SCROLL REVEAL
    ================================= */

    const revealElements =
        document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver =
            new IntersectionObserver((entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        observer.unobserve(entry.target);
                    }

                });

            }, {
                threshold: 0.15
            });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("active");
        });

    }


    /* =================================
       5. THANK YOU POPUP
    ================================= */

    const thankYouPopup =
        document.getElementById("thankYouPopup");

    if (thankYouPopup) {

        let popupShown = false;

        window.addEventListener("scroll", () => {

            const pageHeight =
                document.documentElement.scrollHeight;

            const scrollPosition =
                window.scrollY + window.innerHeight;

            if (
                scrollPosition >= pageHeight - 100 &&
                !popupShown
            ) {

                thankYouPopup.classList.add("show");

                popupShown = true;

                setTimeout(() => {
                    thankYouPopup.classList.remove("show");
                }, 3500);

            }

        });
    }


    /* =================================
       6. ADD TO CART BUTTONS
    ================================= */

    document.querySelectorAll(
        ".add-to-cart, [data-add-to-cart]"
    ).forEach(button => {

        button.addEventListener("click", () => {

            const card =
                button.closest(".product-card");

            if (!card || !window.AVORACart) return;

            const product = {
                id:
                    card.dataset.id ||
                    card.dataset.productId,

                name:
                    card.querySelector("h3")?.textContent.trim() ||
                    "AVORA Product",

                price:
                    window.AVORACart.getPrice
                        ? window.AVORACart.getPrice(card)
                        : 0,

                image:
                    card.querySelector("img")?.src || "",

                quantity: 1
            };

            if (!product.id) {
                alert("Product ID is missing.");
                return;
            }

            if (product.price <= 0) {
                alert("Product price is missing.");
                return;
            }

            window.AVORACart.add(product);

        });

    });


    /* =================================
       7. WISHLIST BUTTONS
    ================================= */

    document.querySelectorAll(
        ".add-to-wishlist, [data-add-to-wishlist]"
    ).forEach(button => {

        button.addEventListener("click", () => {

            const card =
                button.closest(".product-card");

            if (!card || !window.AVORAWishlist) return;

            const priceElement =
                card.querySelector(
                    ".product-price, [data-price]"
                );

            const priceText =
                priceElement?.dataset.price ||
                priceElement?.textContent ||
                "0";

            const product = {

                id:
                    card.dataset.id ||
                    card.dataset.productId,

                name:
                    card.querySelector("h3")?.textContent.trim() ||
                    "AVORA Product",

                price:
                    Number(
                        priceText.replace(/[^\d.]/g, "")
                    ) || 0,

                image:
                    card.querySelector("img")?.src || ""
            };

            if (!product.id) {
                alert("Product ID is missing.");
                return;
            }

            window.AVORAWishlist.add(product);

        });

    });


    /* =================================
       8. PRODUCT FILTER BUTTONS
    ================================= */

    document.querySelectorAll(
        "[data-filter]"
    ).forEach(button => {

        button.addEventListener("click", () => {

            if (!window.AVORAProducts) return;

            const category = button.dataset.filter;

            window.AVORAProducts.filter(category);

            document.querySelectorAll(
                "[data-filter]"
            ).forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

        });

    });


    /* =================================
       9. PRODUCT SORTING
    ================================= */

    const sortSelect =
        document.getElementById("sortProducts");

    if (sortSelect) {

        sortSelect.addEventListener("change", () => {

            if (!window.AVORAProducts) return;

            window.AVORAProducts.sort(
                sortSelect.value
            );

        });

    }


    /* =================================
       10. CART QUANTITY CONTROLS
    ================================= */

    document.querySelectorAll(
        "[data-quantity-increase]"
    ).forEach(button => {

        button.addEventListener("click", () => {

            const id = button.dataset.quantityIncrease;

            window.AVORACart?.updateQuantity(id, 1);

        });

    });

    document.querySelectorAll(
        "[data-quantity-decrease]"
    ).forEach(button => {

        button.addEventListener("click", () => {

            const id = button.dataset.quantityDecrease;

            window.AVORACart?.updateQuantity(id, -1);

        });

    });


    /* =================================
       11. CLEAR CART
    ================================= */

    const clearCartButton =
        document.getElementById("clearCart");

    if (clearCartButton) {

        clearCartButton.addEventListener("click", () => {

            if (confirm("Do you want to clear your cart?")) {
                window.AVORACart?.clear();
            }

        });

    }


    /* =================================
       12. REMOVE CART ITEMS
    ================================= */

    document.querySelectorAll(
        "[data-remove-cart]"
    ).forEach(button => {

        button.addEventListener("click", () => {

            const id = button.dataset.removeCart;

            window.AVORACart?.remove(id);

        });

    });


    /* =================================
       13. REMOVE WISHLIST ITEMS
    ================================= */

    document.querySelectorAll(
        "[data-remove-wishlist]"
    ).forEach(button => {

        button.addEventListener("click", () => {

            const id = button.dataset.removeWishlist;

            window.AVORAWishlist?.remove(id);

        });

    });


    /* =================================
       14. CONTACT FORM MESSAGE
    ================================= */

    const contactForm =
        document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            alert(
                "Thank you for contacting AVORA. " +
                "Message delivery needs to be connected."
            );

        });

    }


    /* =================================
       15. BACK TO TOP
    ================================= */

    const backToTop =
        document.getElementById("backToTop");

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

});
