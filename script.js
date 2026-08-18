"use strict";

/* =====================================================
   HAMZA'S FLAVOURS
   Main Website JavaScript
===================================================== */


/* =====================================================
   PRODUCT DATABASE
===================================================== */

const products = {

    1: {
        id: 1,
        name: "Classic Chicken Broast",
        price: 499,
        category: "broast",
        image:
            "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=85"
    },

    2: {
        id: 2,
        name: "Spicy Fire Broast",
        price: 549,
        category: "broast",
        image:
            "https://images.unsplash.com/photo-1562967916-eb82221dfb92?auto=format&fit=crop&w=500&q=85"
    },

    3: {
        id: 3,
        name: "HFP Zinger",
        price: 449,
        category: "burgers",
        image:
            "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=85"
    },

    4: {
        id: 4,
        name: "Double Smash Burger",
        price: 599,
        category: "burgers",
        image:
            "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=85"
    },

    5: {
        id: 5,
        name: "Loaded Cheese Fries",
        price: 349,
        category: "fries",
        image:
            "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=85"
    },

    6: {
        id: 6,
        name: "Family Broast Deal",
        price: 1499,
        category: "deals",
        image:
            "https://images.unsplash.com/photo-1562967916-eb82221dfb92?auto=format&fit=crop&w=500&q=85"
    },

    7: {
        id: 7,
        name: "HFP Burger Deal",
        price: 699,
        category: "deals",
        image:
            "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=500&q=85"
    },

    8: {
        id: 8,
        name: "Chilled Drink",
        price: 120,
        category: "drinks",
        image:
            "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=500&q=85"
    }

};


/* =====================================================
   CART
===================================================== */

let cart = JSON.parse(
    localStorage.getItem("hamzasCart")
) || [];


/* =====================================================
   DOM ELEMENTS
===================================================== */

const loader =
    document.getElementById("loader");

const header =
    document.getElementById("header");

const themeBtn =
    document.getElementById("themeBtn");

const menuBtn =
    document.getElementById("menuBtn");

const navLinks =
    document.getElementById("navLinks");

const cartBtn =
    document.getElementById("cartBtn");

const cartSidebar =
    document.getElementById("cartSidebar");

const cartOverlay =
    document.getElementById("cartOverlay");

const closeCart =
    document.getElementById("closeCart");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const cartTotal =
    document.getElementById("cartTotal");

const checkoutBtn =
    document.getElementById("checkoutBtn");

const checkoutModal =
    document.getElementById("checkoutModal");

const closeModal =
    document.getElementById("closeModal");

const orderForm =
    document.getElementById("orderForm");

const checkoutTotal =
    document.getElementById("checkoutTotal");

const toast =
    document.getElementById("toast");

const filterButtons =
    document.querySelectorAll(".filter-btn");

const foodCards =
    document.querySelectorAll(".food-card");

const addButtons =
    document.querySelectorAll(".add-btn");

const revealElements =
    document.querySelectorAll(".reveal");

const startOrdering =
    document.getElementById("startOrdering");

const navOrder =
    document.getElementById("navOrder");

const dealBtn =
    document.getElementById("dealBtn");


/* =====================================================
   LOADER
===================================================== */

window.addEventListener(
    "load",
    () => {

        setTimeout(() => {

            loader.classList.add("hidden");

        }, 900);

    }
);


/* =====================================================
   HEADER SCROLL
===================================================== */

function updateHeader() {

    if (window.scrollY > 60) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}

window.addEventListener(
    "scroll",
    updateHeader,
    {
        passive: true
    }
);


/* =====================================================
   MOBILE NAVIGATION
===================================================== */

menuBtn.addEventListener(
    "click",
    () => {

        navLinks.classList.toggle("open");

        document.body.classList.toggle(
            "menu-open"
        );

    }
);


navLinks
    .querySelectorAll("a")
    .forEach(
        link => {

            link.addEventListener(
                "click",
                () => {

                    navLinks.classList.remove(
                        "open"
                    );

                    document.body.classList.remove(
                        "menu-open"
                    );

                }
            );

        }
    );


/* =====================================================
   THEME TOGGLE
===================================================== */

const savedTheme =
    localStorage.getItem(
        "hamzasTheme"
    );

if (savedTheme === "dark") {

    document.body.classList.add("dark");

    updateThemeIcon();

}


themeBtn.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "dark"
        );

        const isDark =
            document.body.classList.contains(
                "dark"
            );

        localStorage.setItem(
            "hamzasTheme",
            isDark
                ? "dark"
                : "light"
        );

        updateThemeIcon();

    }
);


function updateThemeIcon() {

    const icon =
        themeBtn.querySelector("i");

    const isDark =
        document.body.classList.contains(
            "dark"
        );

    icon.className =
        isDark
            ? "fa-solid fa-sun"
            : "fa-solid fa-moon";
}


/* =====================================================
   MENU FILTER
===================================================== */

filterButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                filterButtons.forEach(
                    btn =>
                        btn.classList.remove(
                            "active"
                        )
                );

                button.classList.add(
                    "active"
                );

                const category =
                    button.dataset.category;

                foodCards.forEach(
                    card => {

                        const cardCategory =
                            card.dataset.category;

                        if (
                            category === "all" ||
                            category === cardCategory
                        ) {

                            card.classList.remove(
                                "hidden"
                            );

                        } else {

                            card.classList.add(
                                "hidden"
                            );

                        }

                    }
                );

            }
        );

    }
);


/* =====================================================
   ADD TO CART
===================================================== */

addButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                const id =
                    Number(button.dataset.id);

                addToCart(id);

            }
        );

    }
);


function addToCart(id, quantity = 1) {

    const existing =
        cart.find(
            item => item.id === id
        );

    if (existing) {

        existing.quantity += quantity;

    } else {

        cart.push({
            id,
            quantity
        });

    }

    saveCart();

    updateCart();

    showToast(
        `${products[id].name} added to your order.`
    );

}


/* =====================================================
   REMOVE ITEM
===================================================== */

function removeFromCart(id) {

    cart =
        cart.filter(
            item => item.id !== id
        );

    saveCart();

    updateCart();

}


/* =====================================================
   CHANGE QUANTITY
===================================================== */

function changeQuantity(id, change) {

    const item =
        cart.find(
            item => item.id === id
        );

    if (!item) {
        return;
    }

    item.quantity += change;

    if (item.quantity <= 0) {

        removeFromCart(id);

        return;

    }

    saveCart();

    updateCart();

}


/* =====================================================
   SAVE CART
===================================================== */

function saveCart() {

    localStorage.setItem(
        "hamzasCart",
        JSON.stringify(cart)
    );

}


/* =====================================================
   CART TOTAL
===================================================== */

function calculateTotal() {

    return cart.reduce(
        (total, item) => {

            const product =
                products[item.id];

            return total +
                product.price *
                item.quantity;

        },
        0
    );

}


/* =====================================================
   CART COUNT
===================================================== */

function calculateCount() {

    return cart.reduce(
        (total, item) =>
            total + item.quantity,
        0
    );

}


/* =====================================================
   UPDATE CART UI
===================================================== */

function updateCart() {

    const count =
        calculateCount();

    const total =
        calculateTotal();

    cartCount.textContent =
        count;

    cartTotal.textContent =
        `Rs. ${total.toLocaleString()}`;

    checkoutTotal.textContent =
        `Rs. ${total.toLocaleString()}`;


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <i class="fa-solid fa-bag-shopping"></i>

                <p>
                    Your bag is empty.
                </p>

                <button
                    id="startOrdering"
                >
                    Start Ordering
                </button>

            </div>

        `;

        const newStartOrdering =
            document.getElementById(
                "startOrdering"
            );

        newStartOrdering.addEventListener(
            "click",
            closeCartPanel
        );

        return;

    }


    cartItems.innerHTML =
        cart.map(
            item => {

                const product =
                    products[item.id];

                const itemTotal =
                    product.price *
                    item.quantity;

                return `

                    <div class="cart-item">

                        <img
                            src="${product.image}"
                            alt="${product.name}"
                        >

                        <div class="cart-item-info">

                            <h4>
                                ${product.name}
                            </h4>

                            <p>
                                Rs. ${product.price.toLocaleString()}
                            </p>

                            <div class="quantity">

                                <button
                                    onclick="changeQuantity(${product.id}, -1)"
                                    aria-label="Decrease quantity"
                                >
                                    −
                                </button>

                                <span>
                                    ${item.quantity}
                                </span>

                                <button
                                    onclick="changeQuantity(${product.id}, 1)"
                                    aria-label="Increase quantity"
                                >
                                    +
                                </button>

                            </div>

                        </div>

                        <strong>
                            Rs. ${itemTotal.toLocaleString()}
                        </strong>

                    </div>

                `;

            }
        ).join("");

}


/* =====================================================
   OPEN CART
===================================================== */

function openCartPanel() {

    cartSidebar.classList.add("open");

    cartOverlay.classList.add("open");

    document.body.classList.add(
        "cart-open"
    );

}


/* =====================================================
   CLOSE CART
===================================================== */

function closeCartPanel() {

    cartSidebar.classList.remove("open");

    cartOverlay.classList.remove("open");

    document.body.classList.remove(
        "cart-open"
    );

}


cartBtn.addEventListener(
    "click",
    openCartPanel
);

closeCart.addEventListener(
    "click",
    closeCartPanel
);

cartOverlay.addEventListener(
    "click",
    closeCartPanel
);


/* =====================================================
   ORDER NOW BUTTON
===================================================== */

navOrder.addEventListener(
    "click",
    () => {

        document
            .getElementById("menu")
            .scrollIntoView({
                behavior: "smooth"
            });

    }
);


/* =====================================================
   DEAL BUTTON
===================================================== */

dealBtn.addEventListener(
    "click",
    () => {

        /*
        Product 6 is our demo
        Family Broast Deal.
        */

        addToCart(6);

        openCartPanel();

    }
);


/* =====================================================
   CHECKOUT
===================================================== */

checkoutBtn.addEventListener(
    "click",
    () => {

        if (cart.length === 0) {

            showToast(
                "Your order is empty."
            );

            return;

        }

        checkoutTotal.textContent =
            `Rs. ${calculateTotal().toLocaleString()}`;

        checkoutModal.classList.add(
            "open"
        );

        document.body.classList.add(
            "modal-open"
        );

    }
);


/* =====================================================
   CLOSE MODAL
===================================================== */

function closeCheckoutModal() {

    checkoutModal.classList.remove(
        "open"
    );

    document.body.classList.remove(
        "modal-open"
    );

}

closeModal.addEventListener(
    "click",
    closeCheckoutModal
);


checkoutModal.addEventListener(
    "click",
    event => {

        if (
            event.target === checkoutModal
        ) {

            closeCheckoutModal();

        }

    }
);


/* =====================================================
   ORDER FORM
===================================================== */

orderForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();

        const name =
            document
                .getElementById(
                    "customerName"
                )
                .value.trim();

        const phone =
            document
                .getElementById(
                    "customerPhone"
                )
                .value.trim();

        const address =
            document
                .getElementById(
                    "customerAddress"
                )
                .value.trim();


        if (
            !name ||
            !phone ||
            !address
        ) {

            showToast(
                "Please complete all fields."
            );

            return;

        }


        /*
        Generate order number.
        */

        const orderNumber =
            "HFP-" +
            Math.floor(
                100000 +
                Math.random() * 900000
            );


        /*
        Build order summary.
        */

        const orderItems =
            cart.map(
                item => {

                    const product =
                        products[item.id];

                    return `${product.name} x${item.quantity}`;

                }
            ).join("\n");


        const total =
            calculateTotal();


        /*
        Demo order data.

        In a production app,
        send this data to your
        backend/database.
        */

        const order = {

            orderNumber,

            customer: {
                name,
                phone,
                address
            },

            items: cart,

            total,

            createdAt:
                new Date().toISOString()

        };


        localStorage.setItem(
            "lastHamzasOrder",
            JSON.stringify(order)
        );


        /*
        WhatsApp message.

        Replace the number below
        with the restaurant's real
        WhatsApp number.
        */

        const whatsappNumber =
            "923000000000";

        const message =
            `Assalam-o-Alaikum Hamza's Flavours!\n\n` +

            `Order: ${orderNumber}\n` +

            `Name: ${name}\n` +

            `Phone: ${phone}\n` +

            `Address: ${address}\n\n` +

            `Order Items:\n${orderItems}\n\n` +

            `Total: Rs. ${total.toLocaleString()}`;


        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=` +
            encodeURIComponent(message);


        /*
        Clear cart.
        */

        cart = [];

        saveCart();

        updateCart();

        closeCheckoutModal();

        closeCartPanel();

        orderForm.reset();


        showToast(
            `Order ${orderNumber} created!`
        );


        /*
        Open WhatsApp after a short delay.
        */

        setTimeout(
            () => {

                window.open(
                    whatsappURL,
                    "_blank"
                );

            },
            900
        );

    }
);


/* =====================================================
   TOAST
===================================================== */

let toastTimer;

function showToast(message) {

    const text =
        toast.querySelector("span");

    text.textContent =
        message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            2800
        );

}


/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },
        {
            threshold: .1,

            rootMargin:
                "0px 0px -50px 0px"
        }
    );


revealElements.forEach(
    element => {

        revealObserver.observe(
            element
        );

    }
);


/* =====================================================
   ESC KEY
===================================================== */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            closeCartPanel();

            closeCheckoutModal();

            navLinks.classList.remove(
                "open"
            );

            document.body.classList.remove(
                "menu-open"
            );

        }

    }
);


/* =====================================================
   INITIALIZE
===================================================== */

updateCart();

updateHeader();

updateThemeIcon();