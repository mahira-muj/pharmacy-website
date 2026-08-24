/**
 * MediCare Plus - Main Global App Scripts & UI Interactions
 */

// Toast Notifications Engine - Cute Pill Bubble
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let iconEmoji = '✨';
  if (type === 'success') {
    iconEmoji = '🎉';
  } else if (type === 'error') {
    iconEmoji = '🌸';
  } else {
    iconEmoji = '💊';
  }

  toast.innerHTML = `
    <div style="font-size: 1.15rem; line-height: 1; flex-shrink: 0;">${iconEmoji}</div>
    <div style="font-size: 0.875rem; font-weight: 700; flex: 1; color: var(--text-primary);">${message}</div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(15px) scale(0.9)';
    toast.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 300);
  }, 3600);
}

// Quick View Modal
function openQuickView(productId, event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }

  const product = getProductById(productId);
  if (!product) return;

  let modal = document.getElementById('quick-view-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'quick-view-modal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-box" style="max-width: 780px;">
      <button class="modal-close-btn" onclick="closeModal('quick-view-modal')" aria-label="Close">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: center;" class="quick-view-grid">
        <div style="background: linear-gradient(135deg, #f8fafc 0%, #f0f9ff 100%); padding: 1.75rem; border-radius: var(--radius-lg); border: 1.5px solid var(--border-light); display: flex; justify-content: center; align-items: center; height: 260px;">
          <img src="${product.image}" alt="${product.name}" style="max-height: 220px; object-fit: contain; filter: drop-shadow(0 6px 12px rgba(0,0,0,0.08));" />
        </div>
        <div>
          <div style="font-size: 0.8125rem; font-weight: 800; color: var(--primary-500); text-transform: uppercase; letter-spacing: 0.05em;">${product.brand}</div>
          <h3 style="font-family: 'Outfit', sans-serif; font-size: 1.35rem; font-weight: 800; margin: 0.25rem 0 0.5rem; line-height: 1.3; color: var(--text-primary);">${product.name}</h3>
          
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.75rem;">
            <span class="badge badge-success">★ ${product.rating}</span>
            <span style="font-size: 0.8125rem; color: #64748b; font-weight: 600;">(${product.reviewsCount} verified reviews)</span>
          </div>

          <p style="font-size: 0.875rem; color: #475569; margin-bottom: 1rem; line-height: 1.5;">${product.description}</p>
          
          ${product.prescriptionRequired ? `
            <div style="background: #fff1f2; border: 1.5px solid #fecdd3; padding: 0.5rem 0.85rem; border-radius: var(--radius-md); font-size: 0.8125rem; color: #9f1239; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem; font-weight: 600;">
              <span>🩺</span> <strong>Doctor's Prescription Required</strong>
            </div>
          ` : ''}

          <div style="display: flex; align-items: baseline; gap: 0.65rem; margin-bottom: 1.25rem;">
            <span style="font-family: 'Outfit', sans-serif; font-size: 1.85rem; font-weight: 800; color: var(--text-primary);">₹${product.price}</span>
            <span style="font-size: 1rem; color: #94a3b8; text-decoration: line-through;">₹${product.mrp}</span>
            <span class="badge-cute-deal">${product.discountPercent}% OFF</span>
          </div>

          <div style="display: flex; gap: 0.75rem;">
            <button class="btn btn-primary btn-block" onclick="handleAddToCart('${product.id}', 1); closeModal('quick-view-modal');">
              🛒 Add to Cart
            </button>
            <a href="product.html?id=${product.id}" class="btn btn-outline">
              Full Details
            </a>
          </div>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
  }
}

// Global Modal Backdrop Click Handler
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-backdrop')) {
    e.target.classList.remove('active');
  }
});

// Location Selector Modal
function openLocationModal() {
  let modal = document.getElementById('location-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'location-modal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  const currentLoc = localStorage.getItem('medicare_user_location') || 'Bengaluru 560001';

  modal.innerHTML = `
    <div class="modal-box" style="max-width: 480px;">
      <button class="modal-close-btn" onclick="closeModal('location-modal')">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
      <div style="font-size: 1.75rem; margin-bottom: 0.25rem;">📍</div>
      <h3 style="font-family: 'Outfit', sans-serif; font-size: 1.4rem; font-weight: 800; margin-bottom: 0.5rem; color: var(--text-primary);">Select Delivery Location</h3>
      <p style="font-size: 0.875rem; color: #64748b; margin-bottom: 1.25rem;">Enter your pincode to check instant medicine availability and 2-hour express delivery.</p>
      
      <div style="display: flex; gap: 0.5rem; margin-bottom: 1.5rem;">
        <input type="text" id="pincode-input" class="form-input" placeholder="Enter 6-digit Pincode (e.g. 560001)" maxlength="6" value="${currentLoc.split(' ')[1] || ''}" style="border-radius: var(--radius-full); padding: 0.65rem 1.1rem;" />
        <button class="btn btn-primary" onclick="handlePincodeSubmit()">Apply</button>
      </div>

      <div style="font-size: 0.8125rem; font-weight: 700; color: #64748b; margin-bottom: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em;">Popular Fast Delivery Hubs</div>
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
        <button class="btn btn-sm btn-secondary" onclick="setLocation('Bengaluru 560001')">🌸 Bengaluru</button>
        <button class="btn btn-sm btn-secondary" onclick="setLocation('Mumbai 400001')">🏙️ Mumbai</button>
        <button class="btn btn-sm btn-secondary" onclick="setLocation('New Delhi 110001')">🏛️ New Delhi</button>
        <button class="btn btn-sm btn-secondary" onclick="setLocation('Hyderabad 500001')">💎 Hyderabad</button>
        <button class="btn btn-sm btn-secondary" onclick="setLocation('Chennai 600001')">🌊 Chennai</button>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

function setLocation(locString) {
  localStorage.setItem('medicare_user_location', locString);
  const elements = document.querySelectorAll('.user-location-text');
  elements.forEach(el => el.textContent = locString);
  closeModal('location-modal');
  showToast(`Delivery location set to ${locString}`, 'success');
}

function handlePincodeSubmit() {
  const pin = document.getElementById('pincode-input')?.value.trim();
  if (pin && pin.length === 6 && /^\d+$/.test(pin)) {
    setLocation(`PIN ${pin}`);
  } else {
    showToast('Please enter a valid 6-digit PIN code.', 'error');
  }
}

// Prescription Upload Modal - Uses Enhanced Prescription System
function openPrescriptionModal() {
  if (window.PrescriptionHandler && typeof window.PrescriptionHandler.openUploadModal === 'function') {
    window.PrescriptionHandler.openUploadModal();
  } else {
    showToast('Opening prescription portal...', 'info');
  }
}

// Setup Cute Floating Pharmacist & Quick Help Widget
function setupCuteAssistant() {
  if (document.getElementById('cute-pharmacist-widget')) return;

  const widget = document.createElement('div');
  widget.id = 'cute-pharmacist-widget';
  widget.className = 'cute-assistant-bubble';
  widget.innerHTML = `
    <div id="cute-assistant-panel" class="assistant-quick-panel">
      <div class="assistant-panel-header">
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <div style="width: 32px; height: 32px; border-radius: 50%; background: #ecfdf5; display: flex; align-items: center; justify-content: center; font-size: 1.1rem;">👩‍⚕️</div>
          <div>
            <div style="font-weight: 800; font-size: 0.9rem; color: var(--text-primary); line-height: 1.1;">Dr. Priya Sharma</div>
            <div style="font-size: 0.72rem; color: #059669; font-weight: 700; display: flex; align-items: center; gap: 4px;">
              <span class="online-pulse-dot" style="width: 6px; height: 6px;"></span> Online Pharmacist
            </div>
          </div>
        </div>
        <button onclick="toggleCuteAssistant()" style="background: none; border: none; font-size: 1.1rem; color: #94a3b8; cursor: pointer; padding: 2px;">✕</button>
      </div>

      <div style="font-size: 0.8125rem; color: #64748b; line-height: 1.4;">
        Hi! How can our pharmacy team assist your healthcare today?
      </div>

      <div style="display: flex; flex-direction: column; gap: 0.45rem;">
        <button class="assistant-action-btn" onclick="openPrescriptionModal(); toggleCuteAssistant();">
          <span style="font-size: 1.1rem;">📄</span>
          <div>
            <div style="font-weight: 700; font-size: 0.8125rem;">Upload Doctor's Rx</div>
            <div style="font-size: 0.72rem; color: #64748b;">Instant review & doorstep dispatch</div>
          </div>
        </button>

        <button class="assistant-action-btn" onclick="showToast('Connecting you with our 24/7 pharmacist on call...', 'info'); toggleCuteAssistant();">
          <span style="font-size: 1.1rem;">💬</span>
          <div>
            <div style="font-weight: 700; font-size: 0.8125rem;">Free Pharmacist Advice</div>
            <div style="font-size: 0.72rem; color: #64748b;">Dosage, substitutes & interactions</div>
          </div>
        </button>

        <button class="assistant-action-btn" onclick="applyQuickPromo(); toggleCuteAssistant();">
          <span style="font-size: 1.1rem;">🎁</span>
          <div>
            <div style="font-weight: 700; font-size: 0.8125rem;">Claim ₹150 Off Coupon</div>
            <div style="font-size: 0.72rem; color: #64748b;">Use code: CARE150</div>
          </div>
        </button>
      </div>
    </div>

    <button id="cute-assistant-btn" class="assistant-pill-trigger" onclick="toggleCuteAssistant()" title="Ask Pharmacist & Quick Services">
      <span class="online-pulse-dot"></span>
      <span>👩‍⚕️ Pharmacy Help</span>
    </button>
  `;

  document.body.appendChild(widget);
}

function toggleCuteAssistant() {
  const panel = document.getElementById('cute-assistant-panel');
  if (panel) {
    panel.classList.toggle('active');
  }
}

function applyQuickPromo() {
  localStorage.setItem('medicare_applied_coupon', 'CARE150');
  showToast('🎉 Coupon CARE150 applied! You will save ₹150 on checkout.', 'success');
}

// Live Search Autocomplete
function setupLiveSearch() {
  const searchInputs = document.querySelectorAll('.search-input-field');
  
  searchInputs.forEach(input => {
    const parentForm = input.closest('.header-search-form');
    if (!parentForm) return;

    let suggestionsBox = parentForm.querySelector('.search-suggestions-box');
    if (!suggestionsBox) {
      suggestionsBox = document.createElement('div');
      suggestionsBox.className = 'search-suggestions-box';
      parentForm.appendChild(suggestionsBox);
    }

    input.addEventListener('input', (e) => {
      const q = e.target.value.trim();
      if (q.length < 2) {
        suggestionsBox.classList.remove('active');
        suggestionsBox.innerHTML = '';
        return;
      }

      const results = searchProducts(q).slice(0, 5);
      if (results.length === 0) {
        suggestionsBox.innerHTML = `
          <div style="padding: 1rem; text-align: center; color: #64748b; font-size: 0.875rem;">
            No medicines found matching "${q}"
          </div>
        `;
        suggestionsBox.classList.add('active');
      } else {
        suggestionsBox.innerHTML = results.map(p => `
          <div class="suggestion-item" onclick="window.location.href='product.html?id=${p.id}'">
            <img src="${p.image}" alt="${p.name}" class="suggestion-img" />
            <div class="suggestion-details">
              <div class="suggestion-name">${p.name}</div>
              <div class="suggestion-category">${p.brand} • ${p.category}</div>
            </div>
            <div class="suggestion-price">₹${p.price}</div>
          </div>
        `).join('') + `
          <div style="padding: 0.6rem 1rem; background: #f8fafc; border-top: 1px solid #e2e8f0; text-align: center;">
            <a href="shop.html?search=${encodeURIComponent(q)}" style="font-size: 0.8125rem; font-weight: 700; color: #0066cc;">
              View all results for "${q}" →
            </a>
          </div>
        `;
        suggestionsBox.classList.add('active');
      }
    });

    // Form submit
    parentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (q) {
        window.location.href = `shop.html?search=${encodeURIComponent(q)}`;
      }
    });
  });

  // Close search suggestions on click outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header-search-form')) {
      document.querySelectorAll('.search-suggestions-box').forEach(box => box.classList.remove('active'));
    }
  });
}

// Mobile Menu Toggle
function setupMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const nav = document.querySelector('.header-nav');
  if (!toggleBtn || !nav) return;

  toggleBtn.addEventListener('click', () => {
    nav.classList.toggle('mobile-active');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header-nav') && !e.target.closest('.mobile-menu-toggle')) {
      nav.classList.remove('mobile-active');
    }
  });
}

// Back to Top Button
function setupBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Location label init
function initLocationLabel() {
  const savedLoc = localStorage.getItem('medicare_user_location') || 'Bengaluru 560001';
  document.querySelectorAll('.user-location-text').forEach(el => {
    el.textContent = savedLoc;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupLiveSearch();
  setupMobileMenu();
  setupBackToTop();
  initLocationLabel();
  setupCuteAssistant();
});

