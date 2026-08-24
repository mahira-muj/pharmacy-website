/**
 * MediCare Plus - Cart State Management (LocalStorage)
 */

const CART_STORAGE_KEY = 'medicare_plus_cart_v1';
const FREE_DELIVERY_THRESHOLD = 499;
const STANDARD_DELIVERY_FEE = 40;

function getCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Error reading cart from localStorage', e);
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateCartBadge();
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: cart }));
  } catch (e) {
    console.error('Error saving cart to localStorage', e);
  }
}

function addToCart(productId, quantity = 1, showNotification = true) {
  const product = getProductById(productId);
  if (!product) {
    if (typeof showToast === 'function') showToast('Product not found.', 'error');
    return false;
  }

  let cart = getCart();
  const existingIndex = cart.findIndex(item => item.id === productId);

  if (existingIndex > -1) {
    cart[existingIndex].quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      mrp: product.mrp,
      image: product.image,
      prescriptionRequired: product.prescriptionRequired,
      quantity: quantity
    });
  }

  saveCart(cart);

  if (showNotification && typeof showToast === 'function') {
    showToast(`Added "${product.name.slice(0, 24)}..." to cart!`, 'success');
  }

  return true;
}

function removeFromCart(productId, showNotification = true) {
  let cart = getCart();
  const initialLength = cart.length;
  cart = cart.filter(item => item.id !== productId);
  
  if (cart.length !== initialLength) {
    saveCart(cart);
    if (showNotification && typeof showToast === 'function') {
      showToast('Item removed from cart.', 'info');
    }
  }
}

function updateQuantity(productId, newQty) {
  let cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  const qty = parseInt(newQty, 10);
  if (isNaN(qty) || qty <= 0) {
    removeFromCart(productId);
  } else {
    item.quantity = Math.min(qty, 20); // Cap at 20 units per order
    saveCart(cart);
  }
}

function clearCart() {
  saveCart([]);
}

function getCartTotals() {
  const cart = getCart();
  let subtotal = 0;
  let totalMrp = 0;
  let totalItems = 0;
  let hasRxItem = false;

  cart.forEach(item => {
    subtotal += item.price * item.quantity;
    totalMrp += item.mrp * item.quantity;
    totalItems += item.quantity;
    if (item.prescriptionRequired) hasRxItem = true;
  });

  const totalDiscount = totalMrp - subtotal;
  const isFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0;
  const deliveryCharge = isFreeDelivery ? 0 : STANDARD_DELIVERY_FEE;
  const grandTotal = subtotal > 0 ? subtotal + deliveryCharge : 0;
  const freeDeliveryRemaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const freeDeliveryProgress = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  return {
    subtotal,
    totalMrp,
    totalDiscount,
    deliveryCharge,
    grandTotal,
    totalItems,
    isFreeDelivery,
    freeDeliveryRemaining,
    freeDeliveryProgress,
    hasRxItem
  };
}

function updateCartBadge() {
  const totals = getCartTotals();
  const badges = document.querySelectorAll('.cart-badge');
  badges.forEach(badge => {
    badge.textContent = totals.totalItems;
    if (totals.totalItems > 0) {
      badge.style.display = 'flex';
    } else {
      badge.textContent = '0';
    }
  });
}

function handleAddToCart(productId, qty = 1, event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  addToCart(productId, qty, true);
}

// Initial badge update on load
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
});
