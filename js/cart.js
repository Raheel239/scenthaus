// ── Cart stored in localStorage ──────────────────────────────
function updateCartBadge() {
  const cart = getCart();
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = total;
    el.classList.toggle('visible', total > 0);
  });
}

function getCart() {
  try { return JSON.parse(localStorage.getItem('sh-cart')) || []; }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem('sh-cart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(perfume, size, price) {
  const cart = getCart();
  const key = `${perfume.id}-${size}`;
  const existing = cart.find(i => i.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: perfume.id,
      name: perfume.name,
      gradient: perfume.gradient,
      size: `${size}ml`,
      price,
      qty: 1,
    });
  }
  saveCart(cart);
}

function removeFromCart(key) {
  saveCart(getCart().filter(i => i.key !== key));
}

function updateQty(key, delta) {
  const cart = getCart().map(i => {
    if (i.key === key) i.qty = Math.max(1, i.qty + delta);
    return i;
  });
  saveCart(cart);
}

function getCartTotal() {
  return getCart().reduce((sum, i) => sum + i.price * i.qty, 0);
}

// ── Render Cart Page ─────────────────────────────────────────
function renderCart() {
  const wrap = document.getElementById('cartWrap');
  if (!wrap) return;

  const cart = getCart();

  if (cart.length === 0) {
    wrap.innerHTML = `
      <div class="cart-empty" style="grid-column:1/-1">
        <h2>Your bag is empty</h2>
        <p>Discover our fragrances and find your signature scent.</p>
        <a href="womens.html" class="btn btn-primary">Shop Women's</a>
        &nbsp;
        <a href="mens.html" class="btn btn-outline" style="margin-top:0.5rem">Shop Men's</a>
      </div>`;
    return;
  }

  const itemsHtml = cart.map(item => `
    <div class="cart-item" data-key="${item.key}">
      <div class="cart-item-visual">
        <div style="background:${item.gradient};width:100%;height:100%;border-radius:10px;"></div>
      </div>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="cart-item-size">${item.size}</div>
        <div class="qty-control">
          <button class="qty-btn" onclick="changeQty('${item.key}', -1)">−</button>
          <span class="qty-num" id="qty-${item.key}">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.key}', 1)">+</button>
        </div>
      </div>
      <div class="cart-item-right">
        <span class="cart-item-price">£${(item.price * item.qty).toFixed(2)}</span>
        <span class="remove-btn" onclick="removeItem('${item.key}')">Remove</span>
      </div>
    </div>
  `).join('');

  const total = getCartTotal();
  const delivery = total >= 100 ? 'Free' : '£4.99';
  const deliveryVal = total >= 100 ? 0 : 4.99;
  const grandTotal = total + deliveryVal;

  wrap.innerHTML = `
    <div class="cart-items-col">
      <h2 class="cart-items-title">Your Bag (${cart.reduce((s,i)=>s+i.qty,0)} items)</h2>
      <div id="cartItems">${itemsHtml}</div>
    </div>
    <div class="order-summary">
      <h3>Order Summary</h3>
      <div class="summary-line"><span>Subtotal</span><span>£${total.toFixed(2)}</span></div>
      <div class="summary-line"><span>Delivery</span><span>${delivery}</span></div>
      ${deliveryVal === 0 ? '<div class="summary-line" style="color:var(--accent);font-size:0.78rem"><span>✓ Free delivery applied</span></div>' : '<div class="summary-line" style="font-size:0.78rem;color:var(--text-muted)"><span>Free delivery over £100</span></div>'}
      <div class="summary-line total"><span>Total</span><span>£${grandTotal.toFixed(2)}</span></div>
      <a href="checkout.html" class="checkout-link">Proceed to Checkout</a>
      <a href="womens.html" class="continue-link">Continue Shopping</a>
    </div>
  `;
}

function changeQty(key, delta) {
  updateQty(key, delta);
  renderCart();
}

function removeItem(key) {
  removeFromCart(key);
  renderCart();
  showToast('Item removed from bag');
}

// ── Render Checkout Summary ──────────────────────────────────
function renderCheckoutSummary() {
  const wrap = document.getElementById('checkoutSummary');
  if (!wrap) return;

  const cart = getCart();
  if (cart.length === 0) {
    window.location.href = 'cart.html';
    return;
  }

  const total = getCartTotal();
  const delivery = total >= 100 ? 0 : 4.99;
  const grand = total + delivery;

  const itemsHtml = cart.map(item => `
    <div class="checkout-item">
      <div class="checkout-item-thumb">
        <div style="background:${item.gradient};width:100%;height:100%;border-radius:8px;"></div>
      </div>
      <div class="checkout-item-info">
        <div class="name">${item.name}</div>
        <div class="meta">${item.size} · Qty ${item.qty}</div>
      </div>
      <span class="checkout-item-price">£${(item.price * item.qty).toFixed(2)}</span>
    </div>
  `).join('');

  wrap.innerHTML = `
    <h3>Order Summary</h3>
    <div class="checkout-items">${itemsHtml}</div>
    <div class="summary-line"><span>Subtotal</span><span>£${total.toFixed(2)}</span></div>
    <div class="summary-line"><span>Delivery</span><span>${delivery === 0 ? 'Free' : '£4.99'}</span></div>
    <div class="summary-line total"><span>Total</span><span>£${grand.toFixed(2)}</span></div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  renderCart();
  renderCheckoutSummary();
});
