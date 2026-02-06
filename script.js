// Elements
const productsContainer = document.getElementById('productsContainer');
const searchInput = document.getElementById('searchInput');

let allProducts = [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Fetch products from API
async function fetchProducts() {
    try {
        const res = await fetch('https://fakestoreapi.com/products');
        const products = await res.json();
        allProducts = products;
        displayProducts(products);
    } catch (error) {
        if (productsContainer) {
            productsContainer.innerHTML = '<p>Failed to load products.</p>';
        }
        console.error(error);
    }
}

// Display products on product page
function displayProducts(products) {
    if (!productsContainer) return;
    productsContainer.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>$${product.price}</p>
            <a href="product-details.html?id=${product.id}" class="btn">View</a>
        `;
        productsContainer.appendChild(card);
    });
}

// Add product to cart from details page
function addToCart(id) {
    const product = allProducts.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.title} added to cart!`);
}

// Search functionality on product page
if (searchInput) {
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        const filtered = allProducts.filter(p =>
            p.title.toLowerCase().includes(query)
        );
        displayProducts(filtered);
    });
}

// Display cart on cart.html
function displayCart() {
    const cartContainer = document.getElementById('cartContainer');
    if (!cartContainer) return;

    cartContainer.innerHTML = '';
    if (cart.length === 0) {
        cartContainer.innerHTML = '<p>Your cart is empty.</p>';
        return;
    }

    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.title}" />
            <h3>${item.title}</h3>
            <p>Price: $${item.price}</p>
            <p>Quantity: 
                <button onclick="updateQuantity(${item.id}, -1)">-</button>
                ${item.quantity}
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
            </p>
            <button onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartContainer.appendChild(div);
    });

    const totalDiv = document.createElement('div');
    totalDiv.className = 'cart-total';
    totalDiv.innerHTML = `<h3>Total: $${total.toFixed(2)}</h3>`;
    cartContainer.appendChild(totalDiv);
}

// Update quantity in cart
function updateQuantity(id, change) {
    const item = cart.find(p => p.id === id);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
}

// Remove item from cart
function removeFromCart(id) {
    cart = cart.filter(p => p.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
}

// Initialize product page
fetchProducts();