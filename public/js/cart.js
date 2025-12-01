// Cart functionality
document.addEventListener('DOMContentLoaded', function() {
    loadCartItems();
});

function loadCartItems() {
    const cart = JSON.parse(localStorage.getItem('shemashop-cart')) || [];
    const cartItems = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    
    if (cart.length === 0) {
        emptyCart.style.display = 'block';
        return;
    }
    
    emptyCart.style.display = 'none';
    
    // In a real app, you'd fetch product details from your API
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="item-image">
                <i class="fas fa-box"></i>
            </div>
            <div class="item-details">
                <h3>Product ${item.id}</h3>
                <p>Product description</p>
                <div class="item-price">$99.99</div>
            </div>
            <div class="item-quantity">
                <button onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <div class="item-total">$${(99.99 * item.quantity).toFixed(2)}</div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
    
    updateCartSummary();
}

function updateQuantity(productId, change) {
    let cart = JSON.parse(localStorage.getItem('shemashop-cart')) || [];
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== productId);
        }
    }
    
    localStorage.setItem('shemashop-cart', JSON.stringify(cart));
    loadCartItems();
    updateCartCount();
}

function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('shemashop-cart')) || [];
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('shemashop-cart', JSON.stringify(cart));
    loadCartItems();
    updateCartCount();
}

function updateCartSummary() {
    const cart = JSON.parse(localStorage.getItem('shemashop-cart')) || [];
    const subtotal = cart.reduce((sum, item) => sum + (99.99 * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 5.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
    
    const checkoutBtn = document.getElementById('checkoutBtn');
    checkoutBtn.disabled = cart.length === 0;
}

function proceedToCheckout() {
    window.location.href = '/checkout.html';
}