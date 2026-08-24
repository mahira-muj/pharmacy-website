/**
 * MediCare Plus - Prescription Management & Pharmacist Verification Engine
 */

const RX_STORAGE_KEY = 'medicare_prescriptions_v1';

// Pre-seeded high quality sample doctor prescriptions
const SAMPLE_PRESCRIPTION_IMAGE = "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80";

// Initialize demo prescriptions if none exist
(function initDemoPrescriptions() {
  try {
    const existing = localStorage.getItem(RX_STORAGE_KEY);
    if (!existing) {
      const demoRx = [
        {
          id: 'RX-98421',
          date: '2026-08-20T11:15:00Z',
          patientName: 'Dr. Sarah Jenkins',
          patientAge: '34',
          patientGender: 'Female',
          doctorName: 'Dr. A. K. Sharma, MD (Reg #KA-20419)',
          clinicName: 'Apollo City Care Clinic, Indiranagar',
          phone: '9876543210',
          image: SAMPLE_PRESCRIPTION_IMAGE,
          fileName: 'Dr_Sharma_Rx_Aug2026.jpg',
          fileSize: '1.4 MB',
          status: 'Verified', // Options: 'Verified', 'Under Review', 'Expired'
          validUntil: '2026-11-20',
          notes: 'Post-viral recovery. 5 days course.',
          extractedMedicines: [
            {
              id: 'med-001',
              name: 'Paracetamol 500mg Tablets',
              brand: 'Crocin / Calpol',
              dosage: '1 tablet 3 times daily after meals for 5 days',
              price: 52,
              quantity: 2
            },
            {
              id: 'med-005',
              name: 'Amoxicillin & Potassium Clavulanate 625mg',
              brand: 'Augmentin 625 Duo',
              dosage: '1 tablet twice daily after food for 5 days',
              price: 198,
              quantity: 1
            },
            {
              id: 'med-006',
              name: 'Pantoprazole 40mg Gastro-Resistant Tablets',
              brand: 'Pan 40',
              dosage: '1 tablet once daily morning before food for 5 days',
              price: 145,
              quantity: 1
            }
          ]
        }
      ];
      localStorage.setItem(RX_STORAGE_KEY, JSON.stringify(demoRx));
    }
  } catch (e) {
    console.error('Error initializing demo prescriptions:', e);
  }
})();

function getAllPrescriptions() {
  try {
    const raw = localStorage.getItem(RX_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function getPrescriptionById(id) {
  const all = getAllPrescriptions();
  return all.find(p => p.id === id) || null;
}

function savePrescription(rxData) {
  const all = getAllPrescriptions();
  all.unshift(rxData);
  localStorage.setItem(RX_STORAGE_KEY, JSON.stringify(all));
  return rxData;
}

function deletePrescription(id) {
  const all = getAllPrescriptions();
  const filtered = all.filter(p => p.id !== id);
  localStorage.setItem(RX_STORAGE_KEY, JSON.stringify(filtered));
  return true;
}

// Current In-Memory State for Upload Modal/Page
let currentRxUpload = {
  file: null,
  imageData: null,
  fileName: '',
  fileSize: '',
  isSample: false
};

/**
 * Handle File Selection (via input or drop)
 */
function processPrescriptionFile(file, previewElementId, callback) {
  if (!file) return;

  const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg', 'application/pdf'];
  if (!validTypes.includes(file.type) && !file.name.match(/\.(jpg|jpeg|png|webp|pdf)$/i)) {
    if (typeof showToast === 'function') {
      showToast('Please upload a valid image (JPG, PNG) or PDF document.', 'error');
    } else {
      alert('Please upload a valid image (JPG, PNG) or PDF document.');
    }
    return;
  }

  if (file.size > 10 * 1024 * 1024) {
    if (typeof showToast === 'function') {
      showToast('File size exceeds 10MB limit. Please upload a smaller file.', 'error');
    }
    return;
  }

  currentRxUpload.file = file;
  currentRxUpload.fileName = file.name;
  currentRxUpload.fileSize = (file.size / 1024 < 1024) 
    ? `${(file.size / 1024).toFixed(1)} KB` 
    : `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
  currentRxUpload.isSample = false;

  const reader = new FileReader();
  reader.onload = function(e) {
    currentRxUpload.imageData = e.target.result;
    renderRxPreview(previewElementId);
    if (callback) callback(currentRxUpload);
  };
  reader.readAsDataURL(file);
}

/**
 * Load Sample Prescription for Instant 1-Click Testing
 */
function loadSamplePrescription(previewElementId, callback) {
  currentRxUpload = {
    file: null,
    imageData: SAMPLE_PRESCRIPTION_IMAGE,
    fileName: 'Dr_AK_Sharma_Prescription_Demo.jpg',
    fileSize: '1.2 MB',
    isSample: true
  };
  renderRxPreview(previewElementId);
  if (typeof showToast === 'function') {
    showToast('Loaded sample doctor prescription for demonstration.', 'info');
  }
  if (callback) callback(currentRxUpload);
}

/**
 * Render visual preview of the uploaded prescription
 */
function renderRxPreview(targetId = 'rx-preview-container') {
  const container = document.getElementById(targetId);
  if (!container) return;

  if (!currentRxUpload.imageData) {
    container.innerHTML = '';
    container.style.display = 'none';
    return;
  }

  const isPdf = currentRxUpload.fileName.toLowerCase().endsWith('.pdf');

  container.style.display = 'block';
  container.innerHTML = `
    <div style="background: #ffffff; border: 1.5px solid #10b981; border-radius: 12px; padding: 1rem; margin-top: 1rem; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.1);">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <span style="display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; border-radius: 50%; background: #ecfdf5; color: #059669; font-weight: 800; font-size: 0.75rem;">✓</span>
          <strong style="color: #065f46; font-size: 0.9375rem;">Prescription Document Ready</strong>
        </div>
        <button type="button" onclick="clearRxUpload('${targetId}')" style="font-size: 0.75rem; color: #ef4444; background: #fef2f2; border: 1px solid #fecdd3; padding: 3px 8px; border-radius: 4px; font-weight: 600;">Remove</button>
      </div>

      <div style="display: flex; gap: 1rem; align-items: center;">
        ${isPdf ? `
          <div style="width: 60px; height: 60px; background: #fef2f2; color: #ef4444; display: flex; flex-direction: column; align-items: center; justify-content: center; border-radius: 8px; font-weight: 800; font-size: 0.75rem; border: 1px solid #fecdd3;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            PDF
          </div>
        ` : `
          <img src="${currentRxUpload.imageData}" alt="Prescription Preview" style="width: 64px; height: 64px; object-fit: cover; border-radius: 8px; border: 1px solid #cbd5e1;" />
        `}
        <div style="flex: 1; min-width: 0;">
          <div style="font-weight: 700; color: #0f172a; font-size: 0.875rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
            ${currentRxUpload.fileName}
          </div>
          <div style="font-size: 0.75rem; color: #64748b; margin-top: 2px;">
            Size: ${currentRxUpload.fileSize} • Status: <span style="color: #059669; font-weight: 600;">Ready for verification</span>
          </div>
        </div>
      </div>
    </div>
  `;

  // Enable any submit buttons
  const submitBtns = document.querySelectorAll('.rx-submit-btn');
  submitBtns.forEach(btn => btn.removeAttribute('disabled'));
}

function clearRxUpload(targetId = 'rx-preview-container') {
  currentRxUpload = {
    file: null,
    imageData: null,
    fileName: '',
    fileSize: '',
    isSample: false
  };
  renderRxPreview(targetId);
  const fileInputs = document.querySelectorAll('.rx-file-input-el');
  fileInputs.forEach(i => { i.value = ''; });
}

/**
 * Global Prescription Modal Launcher
 */
function openPrescriptionModal(preselectedRxId = null) {
  let modal = document.getElementById('rx-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'rx-modal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
  const savedRxList = getAllPrescriptions();

  modal.innerHTML = `
    <div class="modal-box" style="max-width: 620px; padding: 2rem;">
      <button class="modal-close-btn" onclick="closeModal('rx-modal')" aria-label="Close">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>

      <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.35rem;">
        <span class="badge badge-rx" style="font-size: 0.75rem; font-weight: 800;">PRESCRIPTION SERVICE</span>
        <span style="font-size: 0.75rem; color: #059669; font-weight: 700;">✓ Licensed Registered Pharmacists</span>
      </div>

      <h3 style="font-size: 1.4rem; font-weight: 800; color: #0f172a; margin-bottom: 0.35rem;">Upload & Order with Prescription</h3>
      <p style="font-size: 0.875rem; color: #64748b; margin-bottom: 1.25rem;">
        Upload your valid doctor's prescription. Our certified pharmacists will verify dosage, confirm medication brands, and prepare your delivery.
      </p>

      <!-- Tabs: Upload New vs Saved Prescriptions -->
      <div style="display: flex; border-bottom: 2px solid #e2e8f0; margin-bottom: 1.25rem; gap: 1rem;">
        <button id="rx-tab-btn-upload" onclick="switchRxModalTab('upload')" style="padding: 0.5rem 0.75rem; font-weight: 700; font-size: 0.875rem; border-bottom: 2px solid #0066cc; margin-bottom: -2px; color: #0066cc;">
          📤 Upload New Rx
        </button>
        ${savedRxList.length > 0 ? `
          <button id="rx-tab-btn-saved" onclick="switchRxModalTab('saved')" style="padding: 0.5rem 0.75rem; font-weight: 600; font-size: 0.875rem; color: #64748b; border-bottom: 2px solid transparent; margin-bottom: -2px;">
            📋 Saved Prescriptions (${savedRxList.length})
          </button>
        ` : ''}
      </div>

      <!-- PANE 1: Upload New -->
      <div id="rx-modal-pane-upload">
        <!-- Interactive Dropzone -->
        <div 
          id="rx-modal-dropzone" 
          class="rx-dropzone-box"
          style="border: 2px dashed #94a3b8; border-radius: 12px; padding: 2rem 1.5rem; text-align: center; background: #f8fafc; cursor: pointer; transition: all 0.2s ease;"
        >
          <div style="width: 52px; height: 52px; border-radius: 50%; background: #eff6ff; color: #0066cc; display: flex; align-items: center; justify-content: center; margin: 0 auto 0.75rem;">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          </div>
          <div style="font-weight: 700; font-size: 1rem; color: #0f172a; margin-bottom: 0.25rem;">
            Click to Browse or Drag & Drop Prescription
          </div>
          <div style="font-size: 0.8125rem; color: #64748b; margin-bottom: 1rem;">
            Supports JPG, PNG, WebP or PDF (Max 10MB)
          </div>

          <div style="display: flex; justify-content: center; gap: 0.75rem; flex-wrap: wrap;">
            <button type="button" class="btn btn-sm btn-primary" onclick="event.stopPropagation(); document.getElementById('rx-modal-file-input').click();">
              📁 Choose File
            </button>
            <button type="button" class="btn btn-sm btn-secondary" onclick="event.stopPropagation(); loadSamplePrescription('rx-modal-preview');">
              ✨ Use Sample Doctor Rx
            </button>
          </div>

          <input 
            type="file" 
            id="rx-modal-file-input" 
            class="rx-file-input-el"
            accept="image/*,application/pdf"
            style="display: none;" 
          />
        </div>

        <!-- Preview Container -->
        <div id="rx-modal-preview" style="display: none;"></div>

        <!-- Patient Info Fields -->
        <div style="margin-top: 1.25rem; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.25rem;">
          <div style="font-weight: 700; font-size: 0.875rem; color: #0f172a; margin-bottom: 0.75rem;">Patient Details (For Verification)</div>
          
          <div class="form-grid-2">
            <div class="form-group" style="margin-bottom: 0.75rem;">
              <label class="form-label" style="font-size: 0.8125rem;">Patient Full Name *</label>
              <input type="text" id="rx-patient-name" class="form-input" placeholder="e.g. Dr. Sarah Jenkins" value="${currentUser ? currentUser.fullName : ''}" style="font-size: 0.875rem; padding: 0.5rem 0.75rem;" />
            </div>
            <div class="form-group" style="margin-bottom: 0.75rem;">
              <label class="form-label" style="font-size: 0.8125rem;">Contact Mobile *</label>
              <input type="tel" id="rx-patient-phone" class="form-input" placeholder="10-digit mobile" maxlength="10" value="${currentUser ? currentUser.mobile : ''}" style="font-size: 0.875rem; padding: 0.5rem 0.75rem;" />
            </div>
          </div>

          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label" style="font-size: 0.8125rem;">Delivery / Dosage Instructions (Optional)</label>
            <input type="text" id="rx-patient-notes" class="form-input" placeholder="e.g. Deliver 15 days supply, call before delivery" style="font-size: 0.875rem; padding: 0.5rem 0.75rem;" />
          </div>
        </div>

        <!-- Action Buttons -->
        <div style="display: flex; gap: 0.75rem; margin-top: 1.5rem;">
          <button type="button" class="btn btn-primary btn-block btn-lg rx-submit-btn" onclick="submitModalPrescription()">
            Proceed to Pharmacist Verification →
          </button>
          <button type="button" class="btn btn-secondary" onclick="closeModal('rx-modal')">
            Cancel
          </button>
        </div>
      </div>

      <!-- PANE 2: Saved Prescriptions -->
      ${savedRxList.length > 0 ? `
        <div id="rx-modal-pane-saved" style="display: none;">
          <div style="display: flex; flex-direction: column; gap: 0.75rem; max-height: 340px; overflow-y: auto; padding-right: 4px;">
            ${savedRxList.map(rx => `
              <div style="background: #ffffff; border: 1.5px solid #e2e8f0; border-radius: 10px; padding: 1rem; display: flex; justify-content: space-between; align-items: center; transition: all 0.2s;" class="saved-rx-item-card">
                <div style="display: flex; gap: 0.75rem; align-items: center;">
                  <img src="${rx.image}" alt="${rx.id}" style="width: 48px; height: 48px; border-radius: 6px; object-fit: cover; border: 1px solid #cbd5e1;" />
                  <div>
                    <div style="font-weight: 700; color: #0f172a; font-size: 0.9375rem;">${rx.id} • ${rx.patientName}</div>
                    <div style="font-size: 0.75rem; color: #64748b;">${rx.doctorName || 'Verified Practitioner'} • Valid till ${rx.validUntil || '2026-12-31'}</div>
                  </div>
                </div>
                <button type="button" class="btn btn-sm btn-primary" onclick="useSavedPrescription('${rx.id}')">
                  Use This Rx ✓
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

    </div>
  `;

  modal.classList.add('active');

  // Attach Drag & Drop Listeners
  setupRxDropzoneListeners('rx-modal-dropzone', 'rx-modal-file-input', 'rx-modal-preview');
}

/**
 * Tab switcher inside Rx Modal
 */
function switchRxModalTab(tab) {
  const uploadPane = document.getElementById('rx-modal-pane-upload');
  const savedPane = document.getElementById('rx-modal-pane-saved');
  const uploadBtn = document.getElementById('rx-tab-btn-upload');
  const savedBtn = document.getElementById('rx-tab-btn-saved');

  if (tab === 'upload') {
    if (uploadPane) uploadPane.style.display = 'block';
    if (savedPane) savedPane.style.display = 'none';
    if (uploadBtn) {
      uploadBtn.style.color = '#0066cc';
      uploadBtn.style.borderColor = '#0066cc';
    }
    if (savedBtn) {
      savedBtn.style.color = '#64748b';
      savedBtn.style.borderColor = 'transparent';
    }
  } else {
    if (uploadPane) uploadPane.style.display = 'none';
    if (savedPane) savedPane.style.display = 'block';
    if (uploadBtn) {
      uploadBtn.style.color = '#64748b';
      uploadBtn.style.borderColor = 'transparent';
    }
    if (savedBtn) {
      savedBtn.style.color = '#0066cc';
      savedBtn.style.borderColor = '#0066cc';
    }
  }
}

/**
 * Setup Drag & Drop Handlers for any dropzone
 */
function setupRxDropzoneListeners(dropzoneId, fileInputId, previewId) {
  const dropzone = document.getElementById(dropzoneId);
  const fileInput = document.getElementById(fileInputId);

  if (!dropzone || !fileInput) return;

  // Click on dropzone opens file dialog
  dropzone.addEventListener('click', (e) => {
    // Only trigger if click wasn't on button
    if (!e.target.closest('button') && !e.target.closest('input')) {
      fileInput.click();
    }
  });

  fileInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
      processPrescriptionFile(e.target.files[0], previewId);
    }
  });

  ['dragenter', 'dragover'].forEach(eventName => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.style.borderColor = '#0066cc';
      dropzone.style.backgroundColor = '#eff6ff';
      dropzone.style.boxShadow = '0 0 0 4px rgba(0, 102, 204, 0.15)';
    }, false);
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.style.borderColor = '#94a3b8';
      dropzone.style.backgroundColor = '#f8fafc';
      dropzone.style.boxShadow = 'none';
    }, false);
  });

  dropzone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = dt.files;
    if (files && files.length > 0) {
      processPrescriptionFile(files[0], previewId);
    }
  }, false);
}

/**
 * Submit Prescription from Modal & Trigger Pharmacist Verification Simulation
 */
function submitModalPrescription() {
  if (!currentRxUpload.imageData) {
    if (typeof showToast === 'function') {
      showToast('Please select or drop a prescription image/PDF first.', 'error');
    }
    return;
  }

  const patientName = document.getElementById('rx-patient-name')?.value.trim() || 'Valued Patient';
  const patientPhone = document.getElementById('rx-patient-phone')?.value.trim() || '9876543210';
  const notes = document.getElementById('rx-patient-notes')?.value.trim() || 'Regular refill course.';

  const rxId = `RX-${Math.floor(10000 + Math.random() * 90000)}`;

  const newPrescription = {
    id: rxId,
    date: new Date().toISOString(),
    patientName,
    patientAge: '32',
    patientGender: 'Not specified',
    doctorName: 'Dr. A. K. Sharma, MD (Reg #KA-20419)',
    clinicName: 'Verified Clinical Practice',
    phone: patientPhone,
    image: currentRxUpload.imageData,
    fileName: currentRxUpload.fileName || 'Prescription_Document.jpg',
    fileSize: currentRxUpload.fileSize || '1.1 MB',
    status: 'Verified',
    validUntil: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    notes,
    extractedMedicines: [
      {
        id: 'med-001',
        name: 'Paracetamol 500mg Tablets (Strip of 15)',
        brand: 'Crocin / Calpol',
        dosage: '1 tablet 3 times daily after food',
        price: 52,
        quantity: 2
      },
      {
        id: 'med-005',
        name: 'Amoxicillin & Potassium Clavulanate 625mg',
        brand: 'Augmentin 625 Duo',
        dosage: '1 tablet twice daily after meals',
        price: 198,
        quantity: 1
      },
      {
        id: 'med-006',
        name: 'Pantoprazole 40mg Gastro-Resistant Tablets',
        brand: 'Pan 40',
        dosage: '1 tablet once daily morning before food',
        price: 145,
        quantity: 1
      }
    ]
  };

  savePrescription(newPrescription);
  closeModal('rx-modal');
  openVerificationModal(newPrescription);
}

/**
 * Use a saved prescription directly
 */
function useSavedPrescription(rxId) {
  const rx = getPrescriptionById(rxId);
  if (!rx) return;
  closeModal('rx-modal');
  openVerificationModal(rx);
}

/**
 * Animated Pharmacist & AI Verification Scan Modal
 */
function openVerificationModal(prescription) {
  let modal = document.getElementById('rx-verify-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'rx-verify-modal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-box" style="max-width: 680px; padding: 2.25rem;">
      <button class="modal-close-btn" onclick="closeModal('rx-verify-modal')" aria-label="Close">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>

      <div style="text-align: center; margin-bottom: 1.5rem;">
        <div style="width: 64px; height: 64px; border-radius: 50%; background: #ecfdf5; color: #059669; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; border: 2px solid #a7f3d0;">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <span class="badge badge-success" style="font-size: 0.8125rem; font-weight: 800; padding: 4px 12px;">PRESCRIPTION VERIFIED ✓</span>
        <h2 style="font-size: 1.5rem; color: #0f172a; margin: 0.5rem 0 0.25rem;">Prescription #${prescription.id} Approved</h2>
        <p style="font-size: 0.875rem; color: #64748b;">Verified by Registered Senior Pharmacist <strong>Dr. Rajesh Verma (Reg. #KA-48912)</strong></p>
      </div>

      <!-- Extracted Medicines Box -->
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.25rem; margin-bottom: 1.5rem;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; padding-bottom: 0.5rem; border-bottom: 1px solid #e2e8f0;">
          <strong style="color: #0f172a; font-size: 0.9375rem;">Digitized Doctor's Prescription Items</strong>
          <span style="font-size: 0.75rem; color: #059669; font-weight: 700;">3 Medicines Matched</span>
        </div>

        <div style="display: flex; flex-direction: column; gap: 0.75rem;">
          ${prescription.extractedMedicines.map(item => `
            <div style="background: #ffffff; border: 1px solid #e2e8f0; border-radius: 8px; padding: 0.75rem; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <div style="font-weight: 700; color: #0f172a; font-size: 0.875rem;">${item.name}</div>
                <div style="font-size: 0.75rem; color: #0066cc; font-weight: 600;">Dosage: ${item.dosage}</div>
              </div>
              <div style="text-align: right;">
                <div style="font-weight: 800; color: #0f172a; font-size: 0.9375rem;">₹${item.price * item.quantity}</div>
                <div style="font-size: 0.75rem; color: #64748b;">Qty: ${item.quantity}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Action Options -->
      <div style="display: flex; flex-direction: column; gap: 0.75rem;">
        <button type="button" class="btn btn-primary btn-lg btn-block" onclick="addExtractedRxToCart('${prescription.id}')">
          🛒 Add All Prescribed Medicines to Cart & Checkout →
        </button>
        <div style="display: flex; gap: 0.75rem;">
          <a href="upload-prescription.html" class="btn btn-secondary btn-block">View in Prescription Vault</a>
          <button type="button" class="btn btn-outline btn-block" onclick="closeModal('rx-verify-modal')">Close</button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

/**
 * Add digitized items from Rx to Cart
 */
function addExtractedRxToCart(prescriptionId) {
  const rx = getPrescriptionById(prescriptionId);
  if (!rx) return;

  rx.extractedMedicines.forEach(med => {
    if (typeof addToCart === 'function') {
      addToCart(med.id, med.quantity, false);
    }
  });

  closeModal('rx-verify-modal');
  if (typeof showToast === 'function') {
    showToast('Prescribed medicines added to cart! Redirecting to cart...', 'success');
  }

  setTimeout(() => {
    window.location.href = 'cart.html';
  }, 700);
}
