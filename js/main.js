/**
 * MediCare Plus - Main Global App Scripts & UI Interactions
 */

// Toast Notifications Engine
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
  
  let iconSvg = '';
  if (type === 'success') {
    iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
  } else if (type === 'error') {
    iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`;
  } else {
    iconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0066cc" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
  }

  toast.innerHTML = `
    ${iconSvg}
    <div style="font-size: 0.875rem; font-weight: 600; flex: 1;">${message}</div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 300);
  }, 3500);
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
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: center;" class="quick-view-grid">
        <div style="background: #ffffff; padding: 1.5rem; border-radius: 12px; border: 1px solid #e2e8f0; display: flex; justify-content: center; align-items: center; height: 260px;">
          <img src="${product.image}" alt="${product.name}" style="max-height: 220px; object-fit: contain;" />
        </div>
        <div>
          <div style="font-size: 0.8125rem; font-weight: 700; color: #0066cc; text-transform: uppercase;">${product.brand}</div>
          <h3 style="font-size: 1.25rem; margin: 0.25rem 0 0.5rem; line-height: 1.3;">${product.name}</h3>
          
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.75rem;">
            <span class="badge badge-success">★ ${product.rating}</span>
            <span style="font-size: 0.8125rem; color: #64748b;">(${product.reviewsCount} verified reviews)</span>
          </div>

          <p style="font-size: 0.875rem; color: #475569; margin-bottom: 1rem; line-height: 1.5;">${product.description}</p>
          
          ${product.prescriptionRequired ? `
            <div style="background: #fff1f2; border: 1px solid #fecdd3; padding: 0.5rem 0.75rem; border-radius: 6px; font-size: 0.75rem; color: #9f1239; margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
              <strong>Rx Required:</strong> Prescription may be required for this item.
            </div>
          ` : ''}

          <div style="display: flex; align-items: baseline; gap: 0.5rem; margin-bottom: 1.25rem;">
            <span style="font-size: 1.75rem; font-weight: 800; color: #0f172a;">₹${product.price}</span>
            <span style="font-size: 1rem; color: #94a3b8; text-decoration: line-through;">₹${product.mrp}</span>
            <span style="font-size: 0.875rem; font-weight: 700; color: #10b981;">${product.discountPercent}% OFF</span>
          </div>

          <div style="display: flex; gap: 0.75rem;">
            <button class="btn btn-primary btn-block" onclick="handleAddToCart('${product.id}', 1); closeModal('quick-view-modal');">
              Add to Cart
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
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
      <h3 style="font-size: 1.3rem; margin-bottom: 0.5rem;">Select Delivery Location</h3>
      <p style="font-size: 0.875rem; color: #64748b; margin-bottom: 1.25rem;">Enter your pincode to check product availability and fast delivery slots.</p>
      
      <div style="display: flex; gap: 0.5rem; margin-bottom: 1.5rem;">
        <input type="text" id="pincode-input" class="form-input" placeholder="Enter 6-digit Pincode (e.g. 560001)" maxlength="6" value="${currentLoc.split(' ')[1] || ''}" />
        <button class="btn btn-primary" onclick="handlePincodeSubmit()">Apply</button>
      </div>

      <div style="font-size: 0.8125rem; font-weight: 700; color: #64748b; margin-bottom: 0.75rem; text-transform: uppercase;">Popular Cities</div>
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
        <button class="btn btn-sm btn-secondary" onclick="setLocation('Bengaluru 560001')">Bengaluru</button>
        <button class="btn btn-sm btn-secondary" onclick="setLocation('Mumbai 400001')">Mumbai</button>
        <button class="btn btn-sm btn-secondary" onclick="setLocation('New Delhi 110001')">New Delhi</button>
        <button class="btn btn-sm btn-secondary" onclick="setLocation('Hyderabad 500001')">Hyderabad</button>
        <button class="btn btn-sm btn-secondary" onclick="setLocation('Chennai 600001')">Chennai</button>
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
  showToast(`Location set to ${locString}`, 'success');
}

function handlePincodeSubmit() {
  const pin = document.getElementById('pincode-input')?.value.trim();
  if (pin && pin.length === 6 && /^\d+$/.test(pin)) {
    setLocation(`PIN ${pin}`);
  } else {
    showToast('Please enter a valid 6-digit PIN code.', 'error');
  }
}

// Prescription Upload Modal
function openPrescriptionModal() {
  let modal = document.getElementById('rx-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'rx-modal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-box" style="max-width: 540px;">
      <button class="modal-close-btn" onclick="closeModal('rx-modal')">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
      <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.5rem;">
        <span class="badge badge-rx" style="font-size: 0.875rem;">Prescription Upload</span>
      </div>
      <h3 style="font-size: 1.35rem; margin-bottom: 0.5rem;">Order with Prescription</h3>
      <p style="font-size: 0.875rem; color: #64748b; margin-bottom: 1.5rem;">Upload your doctor's valid prescription. Our registered pharmacists will verify it and assist you with your order.</p>

      <div style="border: 2px dashed #cbd5e1; border-radius: 12px; padding: 2rem 1.5rem; text-align: center; background: #f8fafc; margin-bottom: 1.5rem; cursor: pointer;" onclick="document.getElementById('rx-file-input').click()">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0066cc" stroke-width="2" style="margin: 0 auto 0.75rem;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
        <div style="font-weight: 700; font-size: 0.95rem; color: #0f172a; margin-bottom: 0.25rem;">Drag & drop prescription image/PDF here</div>
        <div style="font-size: 0.8125rem; color: #64748b;">Supports JPG, PNG, PDF (Max 5MB)</div>
        <input type="file" id="rx-file-input" style="display: none;" onchange="handleRxFileSelected(event)" />
      </div>

      <div id="rx-file-status" style="display: none; background: #ecfdf5; border: 1px solid #a7f3d0; padding: 0.75rem; border-radius: 8px; margin-bottom: 1.25rem; font-size: 0.875rem; color: #065f46; font-weight: 600;"></div>

      <div style="display: flex; gap: 0.75rem;">
        <button class="btn btn-primary btn-block" onclick="submitPrescription()">Submit for Pharmacist Review</button>
        <button class="btn btn-secondary" onclick="closeModal('rx-modal')">Cancel</button>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

function handleRxFileSelected(e) {
  const file = e.target.files[0];
  const statusDiv = document.getElementById('rx-file-status');
  if (file && statusDiv) {
    statusDiv.style.display = 'block';
    statusDiv.textContent = `✓ Selected: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
  }
}

function submitPrescription() {
  const statusDiv = document.getElementById('rx-file-status');
  if (!statusDiv || statusDiv.style.display === 'none') {
    showToast('Please select a prescription file first.', 'error');
    return;
  }
  closeModal('rx-modal');
  showToast('Prescription uploaded successfully! Our pharmacist will contact you shortly.', 'success');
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
});
