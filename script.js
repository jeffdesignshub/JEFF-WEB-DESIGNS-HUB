// Simple cart array
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add to cart function
function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart!");
}
// Display cart items on cart.html
if (document.body.contains(document.getElementById("cart-items"))) {
    let cartItemsDiv = document.getElementById("cart-items");
    let totalDiv = document.getElementById("total");

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
    } else {
        let total = 0;
        cartItemsDiv.innerHTML = "";

        cart.forEach((item, index) => {
            cartItemsDiv.innerHTML += `
                <div class="cart-item">
                    <span>${item.name}</span>
                    <span>Ksh ${item.price}</span>
                </div>
            `;
            total += item.price;
        });

        totalDiv.innerHTML = "Total: Ksh " + total;
    }
}
// SAMPLE PRODUCT LIST (you can edit later)
const products = [
    { id: 1, name: "Logo Design", price: 1500, img: "https://via.placeholder.com/300" },
    { id: 2, name: "Poster Design", price: 800, img: "https://via.placeholder.com/300" },
    { id: 3, name: "Business Card", price: 500, img: "https://via.placeholder.com/300" },
    { id: 4, name: "Social Media Banner", price: 1000, img: "https://via.placeholder.com/300" }
];

// CART STORAGE
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// DISPLAY PRODUCTS ON products.html
function loadProducts() {
    const container = document.getElementById("products-container");
    if (!container) return;

    container.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.img}" alt="">
            <h3>${product.name}</h3>
            <p>KES ${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `).join("");
}

// ADD TO CART
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(product.name + " added to cart!");
}

// LOAD CART ITEMS IN cart.html
function loadCart() {
    const cartContainer = document.getElementById("cart-items");
    const
const products = [
    { id: 1, name: "Logo Design", price: 1500, img: "images/logo.png" },
    { id: 2, name: "Poster Design", price: 800, img: "images/poster.jpeg" },
    { id: 3, name: "Business Card", price: 500, img: "images/business-card.jpg" },
    { id: 4, name: "Social Media Banner", price: 1000, img: "images/banner.png" }
];
