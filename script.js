// Product Data
const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        category: "Electronics",
        price: 79.99,
        rating: 4.5,
        reviews: 234,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop"
    },
    {
        id: 2,
        name: "Smart Watch Pro",
        category: "Electronics",
        price: 299.99,
        rating: 4.8,
        reviews: 456,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop"
    },
    {
        id: 3,
        name: "Laptop Backpack",
        category: "Accessories",
        price: 49.99,
        rating: 4.3,
        reviews: 167,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop"
    },
    {
        id: 4,
        name: "Running Shoes",
        category: "Fashion",
        price: 89.99,
        rating: 4.6,
        reviews: 892,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop"
    },
    {
        id: 5,
        name: "Coffee Maker",
        category: "Home",
        price: 129.99,
        rating: 4.4,
        reviews: 321,
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=300&h=300&fit=crop"
    },
    {
        id: 6,
        name: "Yoga Mat Premium",
        category: "Sports",
        price: 34.99,
        rating: 4.7,
        reviews: 543,
        image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=300&h=300&fit=crop"
    },
    {
        id: 7,
        name: "Desk Lamp LED",
        category: "Home",
        price: 39.99,
        rating: 4.2,
        reviews: 178,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&h=300&fit=crop"
    },
    {
        id: 8,
        name: "Camera DSLR",
        category: "Electronics",
        price: 899.99,
        rating: 4.9,
        reviews: 678,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&h=300&fit=crop"
    },
    {
        id: 9,
        name: "Leather Wallet",
        category: "Accessories",
        price: 45.99,
        rating: 4.5,
        reviews: 234,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=300&h=300&fit=crop"
    },
    {
        id: 10,
        name: "Sunglasses Classic",
        category: "Fashion",
        price: 59.99,
        rating: 4.4,
        reviews: 445,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=300&fit=crop"
    },
    {
        id: 11,
        name: "Gaming Mouse",
        category: "Electronics",
        price: 69.99,
        rating: 4.6,
        reviews: 567,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop"
    },
    {
        id: 12,
        name: "Water Bottle Steel",
        category: "Sports",
        price: 24.99,
        rating: 4.3,
        reviews: 289,
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=300&fit=crop"
    }
];

// Cart Data
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Current Filters
let currentFilters = {
    search: '',
    categories: [],
    minPrice: 0,
    maxPrice: 1000,
    rating: 0
};

let currentSort = 'featured';

// Initialize App
function initApp() {
    renderProducts();
    updateCartUI();
    attachEventListeners();
    updateProductCount();
}

// Attach Event Listeners
function attachEventListeners() {
    // Search
    document.getElementById('searchInput').addEventListener('input', (e) => {
        currentFilters.search = e.target.value.toLowerCase();
        filterAndRenderProducts();
    });

    // Category Checkboxes
    document.querySelectorAll('.filter-checkbox input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const category = e.target.value;
            if (e.target.checked) {
                currentFilters.categories.push(category);
            } else {
                currentFilters.categories = currentFilters.categories.filter(c => c !== category);
            }
            filterAndRenderProducts();
        });
    });

    // Price Range
    document.getElementById('priceRange').addEventListener('input', (e) => {
        currentFilters.maxPrice = parseInt(e.target.value);
        document.getElementById('maxPrice').textContent = `$${currentFilters.maxPrice}`;
        filterAndRenderProducts();
    });

    // Rating Filter
    document.querySelectorAll('input[name="rating"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            currentFilters.rating = parseFloat(e.target.value);
            filterAndRenderProducts();
        });
    });

    // Reset Filters
    document.getElementById('resetFilters').addEventListener('click', resetFilters);

    // Sort
    document.getElementById('sortSelect').addEventListener('change', (e) => {
        currentSort = e.target.value;
        filterAndRenderProducts();
    });

    // Cart Toggle
    document.getElementById('cartBtn').addEventListener('click', toggleCart);
    document.getElementById('closeCart').addEventListener('click', toggleCart);
    document.getElementById('cartOverlay').addEventListener('click', toggleCart);

    // Checkout
    document.getElementById('checkoutBtn').addEventListener('click', checkout);
}

// Filter and Render Products
function filterAndRenderProducts() {
    let filtered = products.filter(product => {
        // Search Filter
        if (currentFilters.search && !product.name.toLowerCase().includes(currentFilters.search)) {
            return false;
        }

        // Category Filter
        if (currentFilters.categories.length > 0 && !currentFilters.categories.includes(product.category)) {
            return false;
        }

        // Price Filter
        if (product.price < currentFilters.minPrice || product.price > currentFilters.maxPrice) {
            return false;
        }

        // Rating Filter
        if (currentFilters.rating > 0 && product.rating < currentFilters.rating) {
            return false;
        }

        return true;
    });

    // Sort Products
    switch (currentSort) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
        case 'popular':
            filtered.sort((a, b) => b.reviews - a.reviews);
            break;
    }

    renderProducts(filtered);
    updateProductCount(filtered.length);
}

// Render Products
function renderProducts(productsToRender = products) {
    const grid = document.getElementById('productsGrid');
    
    if (productsToRender.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--gray);">No products found</p>';
        return;
    }

    grid.innerHTML = productsToRender.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-content">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${generateStars(product.rating)}</span>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-footer">
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Generate Star Rating
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '★';
    }
    if (halfStar) {
        stars += '★';
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '☆';
    }
    
    return stars;
}

// Update Product Count
function updateProductCount(count = products.length) {
    document.getElementById('productCount').textContent = count;
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    showToast('Product added to cart!');
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

// Update Quantity
function updateQuantity(productId, change) {
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity += change;
        if (cartItem.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

// Update Cart UI
function updateCartUI() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');

    // Update Cart Count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update Cart Items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart"><p>Your cart is empty</p></div>';
        cartTotal.textContent = '$0.00';
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-actions">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="item-qty">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">
                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Update Total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Toggle Cart
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
}

// Reset Filters
function resetFilters() {
    currentFilters = {
        search: '',
        categories: [],
        minPrice: 0,
        maxPrice: 1000,
        rating: 0
    };

    document.getElementById('searchInput').value = '';
    document.querySelectorAll('.filter-checkbox input[type="checkbox"]').forEach(cb => cb.checked = false);
    document.getElementById('priceRange').value = 1000;
    document.getElementById('maxPrice').textContent = '$1000';
    document.querySelectorAll('input[name="rating"]').forEach(radio => radio.checked = false);

    filterAndRenderProducts();
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'error');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showToast(`Order placed! Total: $${total.toFixed(2)}`, 'success');
    
    cart = [];
    saveCart();
    updateCartUI();
    toggleCart();
}

// Toast Notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: ${type === 'success' ? '#48bb78' : '#f56565'};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize on Page Load
initApp();
