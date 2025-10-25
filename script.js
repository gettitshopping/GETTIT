// Products array (initial + dynamic from localStorage)
let products = JSON.parse(localStorage.getItem('products')) || [
    { id: 1, name: 'Luxury Chronograph', price: 12999, image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80' },
    { id: 2, name: 'Smart Fitness Watch', price: 8499, image: 'https://images.unsplash.com/photo-1547996160-81dfd58739c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80' },
    { id: 3, name: 'Classic Leather Strap', price: 6799, image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80' },
    { id: 4, name: 'Sports Digital Watch', price: 5299, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80' },
    { id: 5, name: 'Getiit Swiss Smart Watch', price: 4999, image: 'https://images.unsplash.com/photo-1542496658-e33a7d4d4d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
    { id: 6, name: 'Gettit Mate+ Smart Watch', price: 3799, image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' }
];

// Cart array
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Render products
function renderProducts() {
    const productsList = document.getElementById('products-list');
    productsList.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-price">₹${product.price}</p>
                <div class="product-actions">
                    <button class="btn add-to-cart" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}" data-image="${product.image}">Add to Cart</button>
                    <a href="https://wa.me/919605709376?text=Hello%20GETTIT%2C%20I%20am%20interested%20in%20${encodeURIComponent(product.name)}" class="btn btn-whatsapp" target="_blank" style="padding: 8px 15px;">
                        <i class="fab fa-whatsapp"></i> Inquire
                    </a>
                    <a href="#" style="color: var(--accent);"><i class="far fa-heart"></i></a>
                </div>
            </div>
        `;
        productsList.appendChild(card);
    });
    addCartListeners();
}

// Render cart
function renderCart() {
    const cartItemsList = document.getElementById('cart-items-list');
    cartItemsList.innerHTML = '';
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <span class="cart-item-price">₹${item.price}</span>
                <div class="cart-item-quantity">
                    <button class="quantity-btn decrease">-</button>
                    <input class="quantity-input" type="number" value="${item.quantity}" min="1">
                    <button class="quantity-btn increase">+</button>
                </div>
            </div>
            <button class="cart-item-remove"><i class="fas fa-trash"></i></button>
        `;
        cartItemsList.appendChild(cartItem);
    });
    document.getElementById('cart-subtotal').textContent = `₹${subtotal}`;
    document.getElementById('cart-total').textContent = `₹${subtotal + 200}`;
    document.querySelector('.cart-count').textContent = cart.length;
}

// Add to cart listeners
function addCartListeners() {
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            const existing = cart.find(item => item.id === id);
            if (existing) {
                existing.quantity++;
            } else {
                cart.push({
                    id,
                    name: e.target.dataset.name,
                    price: parseInt(e.target.dataset.price),
                    image: e.target.dataset.image,
                    quantity: 1
                });
            }
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
        });
    });
}

// Navigation
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const sections = ['home-page', 'cart-page', 'admin-login', 'admin-panel'];
        sections.forEach(sec => {
            const element = document.getElementById(sec);
            if (element) element.style.display = 'none';
        });
        if (link.classList.contains('nav-home')) {
            document.getElementById('home-page').style.display = 'block';
        } else if (link.classList.contains('nav-admin')) {
            document.getElementById('admin-login').style.display = 'block';
        }
    });
});

// Login Modal
document.getElementById('login-btn').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('login-modal').style.display = 'flex';
});

document.querySelector('.close-modal').addEventListener('click', () => {
    document.getElementById('login-modal').style.display = 'none';
});

document.getElementById('login-submit').addEventListener('click', () => {
    alert('Logged in!');
    document.getElementById('login-modal').style.display = 'none';
});

// Cart Button
document.getElementById('cart-btn').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('home-page').style.display = 'none';
    document.getElementById('cart-page').style.display = 'block';
    renderCart();
});

// Admin Login
document.getElementById('admin-login-submit').addEventListener('click', () => {
    const username = document.getElementById('admin-username').value;
    const password = document.getElementById('admin-password').value;
    if (username === 'admin' && password === 'password') {
        document.getElementById('admin-login').style.display = 'none';
        document.getElementById('admin-panel').style.display = 'block';
        document.getElementById('total-products').textContent = products.length;
    } else {
        alert('Invalid credentials');
    }
});

// Admin Logout
document.getElementById('admin-logout').addEventListener('click', () => {
    document.getElementById('admin-panel').style.display = 'none';
    document.getElementById('home-page').style.display = 'block';
});

// Show Add Product Form
document.getElementById('add-product-action').addEventListener('click', () => {
    document.getElementById('add-product-form').style.display = 'block';
});

// Add Product
document.getElementById('add-product-submit').addEventListener('click', () => {
    const name = document.getElementById('new-product-name').value;
    const price = parseInt(document.getElementById('new-product-price').value);
    const image = document.getElementById('new-product-image').value;
    if (name && price && image) {
        const newId = products.length + 1;
        products.push({ id: newId, name, price, image });
        localStorage.setItem('products', JSON.stringify(products));
        renderProducts();
        document.getElementById('total-products').textContent = products.length;
        alert('Product added!');
        document.getElementById('add-product-form').style.display = 'none';
        // Clear form fields
        document.getElementById('new-product-name').value = '';
        document.getElementById('new-product-price').value = '';
        document.getElementById('new-product-image').value = '';
    } else {
        alert('Fill all fields');
    }
});

// Initial render
renderProducts();
renderCart();