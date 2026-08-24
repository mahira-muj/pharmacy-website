/**
 * MediCare Plus - Wishlist Management (LocalStorage)
 */

const WISHLIST_STORAGE_KEY = 'medicare_plus_wishlist_v1';

function getWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Error reading wishlist from localStorage', e);
    return [];
  }
}

function saveWishlist(list) {
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(list));
    updateWishlistBadge();
    window.dispatchEvent(new CustomEvent('wishlistUpdated', { detail: list }));
  } catch (e) {
    console.error('Error saving wishlist to localStorage', e);
  }
}

function isInWishlist(productId) {
  const list = getWishlist();
  return list.includes(productId);
}

function toggleWishlist(productId) {
  const product = getProductById(productId);
  if (!product) return false;

  let list = getWishlist();
  const index = list.indexOf(productId);
  let added = false;

  if (index > -1) {
    list.splice(index, 1);
    added = false;
    if (typeof showToast === 'function') {
      showToast(`Removed "${product.name.slice(0, 20)}..." from wishlist.`, 'info');
    }
  } else {
    list.push(productId);
    added = true;
    if (typeof showToast === 'function') {
      showToast(`Added "${product.name.slice(0, 20)}..." to wishlist!`, 'success');
    }
  }

  saveWishlist(list);
  updateWishlistButtons(productId, added);
  return added;
}

function removeFromWishlist(productId) {
  let list = getWishlist();
  list = list.filter(id => id !== productId);
  saveWishlist(list);
  updateWishlistButtons(productId, false);
  if (typeof showToast === 'function') {
    showToast('Item removed from wishlist.', 'info');
  }
}

function moveToCart(productId) {
  if (addToCart(productId, 1, false)) {
    removeFromWishlist(productId);
    if (typeof showToast === 'function') {
      showToast('Moved item to shopping cart!', 'success');
    }
  }
}

function updateWishlistBadge() {
  const list = getWishlist();
  const badges = document.querySelectorAll('.wishlist-badge');
  badges.forEach(badge => {
    badge.textContent = list.length;
  });
}

function updateWishlistButtons(productId, isWishlisted) {
  const buttons = document.querySelectorAll(`[data-wishlist-id="${productId}"], #product-${productId} .product-wishlist-btn`);
  buttons.forEach(btn => {
    if (isWishlisted) {
      btn.classList.add('active');
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', 'currentColor');
    } else {
      btn.classList.remove('active');
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', 'none');
    }
  });
}

function handleWishlistClick(productId, event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  toggleWishlist(productId);
}

// Initial badge update on load
document.addEventListener('DOMContentLoaded', () => {
  updateWishlistBadge();
});
