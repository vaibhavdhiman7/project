
// ====================================
// RETECH STORE - MAIN JAVASCRIPT
// ====================================

// IMPORTANT:
// Replace these sample products and prices
// with your actual shop inventory.

const products = [
    {
        id: 1,
        name: "iPhone 13 pro",
        category: "Mobiles",
        price: 49999,
        oldPrice: 59999,
        condition: "excelent Condition",
        description: "128GB storage | Tested device",
        image: "iuphonme.jpg"
    },
        {                                           
                                                    
       id: 1,                                       
       name: "iPhone 13 pro",                       
       category: "Mobiles",                         
       price: 49999,                                
       oldPrice: 59999,                             
       condition: "excelent Condition",             
       description: "128GB storage | Tested device",
       image: "iuphonme.jpg"                        
        },                                               





    {
        id: 2,
        name: "Samsung Galaxy S21",
        category: "Mobiles",
        price: 15999,
        oldPrice: 21999,
        condition: "Very Good",
        description: "128GB storage | Fully working",
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600"
    },
    {
        id: 3,
        name: "Wireless Earbuds",
        category: "Earphones",
        price: 799,
        oldPrice: 1299,
        condition: "Good Condition",
        description: "Wireless audio | Charging case",
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600"
    },
    {
        id: 4,
        name: "hartron monitor",
        category: "desktop",
        price: 1499,
        oldPrice: 2499,
        condition: "Very Good",
        description: "well used by students",
        image: "bbbb.jpeg"
    },
    {
        id: 5,
        name: "Smart Watch",
        category: "Smartwatches",
        price: 1199,
        oldPrice: 1999,
        condition: "Good Condition",
        description: "Fitness tracking and notifications",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 6,
        name: "Bluetooth Speaker",
        category: "Speakers",
        price: 999,
        oldPrice: 1599,
        condition: "Very Good",
        description: "Portable wireless speaker",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
    },
    {
        id: 7,
        name: "Fast Charger",
        category: "Accessories",
        price: 399,
        oldPrice: 699,
        condition: "Good Condition",
        description: "Fast charging compatible adapter",
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600"
    },
    {
        id: 8,
        name: "Android Smartphone",
        category: "Mobiles",
        price: 8999,
        oldPrice: 12999,
        condition: "Good Condition",
        description: "Affordable Android smartphone",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600"
    }
];

let cart = [];
let activeCategory = "All";

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

// ====================================
// DISPLAY PRODUCTS
// ====================================

function displayProducts() {

    let filtered = products.filter(product => {

        const matchesCategory =
            activeCategory === "All" ||
            product.category === activeCategory;

        const query = searchInput.value.toLowerCase();

        const matchesSearch =
            product.name.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
    });

    if (sortSelect.value === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sortSelect.value === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    productGrid.innerHTML = filtered.map(product => `
        <article class="product-card">

            <div class="product-image">
                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">

                <span class="condition">
                    ${product.condition}
                </span>
            </div>

            <div class="product-info">

                <span class="product-category">
                    ${product.category.toUpperCase()}
                </span>

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <div class="price">
                    ₹${product.price.toLocaleString("en-IN")}
                    <span class="old-price">
                        ₹${product.oldPrice.toLocaleString("en-IN")}
                    </span>
                </div>

                <button class="add-btn" data-id="${product.id}">
                    + Add To Cart
                </button>

            </div>
        </article>
    `).join("");

    document.getElementById("emptyMessage").hidden =
        filtered.length !== 0;
}

// ====================================
// CATEGORY FILTER
// ====================================

document.querySelectorAll(".category-card").forEach(button => {

    button.addEventListener("click", () => {

        activeCategory = button.dataset.category;

        document.querySelectorAll(".category-card")
            .forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        displayProducts();

        document.getElementById("products")
            .scrollIntoView({ behavior: "smooth" });
    });
});

// ====================================
// SEARCH
// ====================================

searchInput.addEventListener("input", displayProducts);
sortSelect.addEventListener("change", displayProducts);

// ====================================
// ADD TO CART
// ====================================

productGrid.addEventListener("click", event => {

    const button = event.target.closest(".add-btn");

    if (!button) return;

    const id = Number(button.dataset.id);

    const product = products.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    button.textContent = "✓ Added!";

    setTimeout(() => {
        button.textContent = "+ Add To Cart";
    }, 1000);
});

// ====================================
// UPDATE CART
// ====================================

function updateCart() {

    const cartItems = document.getElementById("cartItems");

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("cartCount").textContent = totalQuantity;

    document.getElementById("cartTotal").textContent =
        "₹" + totalPrice.toLocaleString("en-IN");

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>₹${item.price.toLocaleString("en-IN")}</p>

                <div class="quantity-controls">

                    <button data-action="decrease"
                            data-id="${item.id}">−</button>

                    <span>${item.quantity}</span>

                    <button data-action="increase"
                            data-id="${item.id}">+</button>

                    <button class="remove-btn"
                            data-action="remove"
                            data-id="${item.id}">✕</button>

                </div>

            </div>
        </div>
    `).join("");
}

// ====================================
// CART QUANTITY CONTROLS
// ====================================

document.getElementById("cartItems").addEventListener("click", event => {

    const button = event.target.closest("[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    const item = cart.find(product => product.id === id);

    if (!item) return;

    if (action === "increase") {
        item.quantity++;
    }

    if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(product => product.id !== id);
        }
    }

    if (action === "remove") {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
});

// ====================================
// OPEN AND CLOSE CART
// ====================================

const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");

function openCart() {
    cartPanel.classList.add("active");
    cartOverlay.classList.add("active");
}

function closeCart() {
    cartPanel.classList.remove("active");
    cartOverlay.classList.remove("active");
}

document.getElementById("cartBtn")
    .addEventListener("click", openCart);

document.getElementById("closeCart")
    .addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);

// ====================================
// WHATSAPP CHECKOUT
// ====================================

// IMPORTANT: Replace with your real WhatsApp number.
// Use country code and number without + or spaces.

const WHATSAPP_NUMBER = "919416366939";

document.getElementById("checkoutBtn").addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    if (!/^91\d{10}$/.test(WHATSAPP_NUMBER)) {
        alert("Shop owner: Please add your valid WhatsApp number in jj.js.");
        return;
    }

    let message = "Hello RETECH STORE! I want to order:\n\n";

    cart.forEach(item => {
        message +=
            `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}\n`;
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    message += `\nTotal Amount: ₹${total}\n`;
    message += "\nPlease confirm availability and delivery details.";

    const url =
        "https://wa.me/" + WHATSAPP_NUMBER +
        "?text=" + encodeURIComponent(message);

    window.open(url, "_blank", "noopener,noreferrer");
});

// ====================================
// DARK MODE
// ====================================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const dark = document.body.classList.contains("dark");

    themeBtn.textContent = dark ? "☀️" : "🌙";

    try {
        localStorage.setItem(
            "retech-theme",
            dark ? "dark" : "light"
        );
    } catch (error) {
        console.warn("Could not save theme.");
    }
});

try {
    if (localStorage.getItem("retech-theme") === "dark") {
        document.body.classList.add("dark");
        themeBtn.textContent = "☀️";
    }
} catch (error) {
    console.warn("Theme storage unavailable.");
}

// ====================================
// MOBILE MENU
// ====================================

document.getElementById("menuBtn").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("show");
});

document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navLinks").classList.remove("show");
    });
});

// ====================================
// START WEBSITE
// ====================================

displayProducts();
updateCart();

console.log("RETECH STORE is running successfully!");
