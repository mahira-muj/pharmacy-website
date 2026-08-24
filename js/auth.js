/**
 * MediCare Plus - Authentication & User State (LocalStorage Demo)
 */

const AUTH_USER_KEY = 'medicare_current_user_v1';
const USERS_DB_KEY = 'medicare_registered_users_v1';

// Seed default demo user if not present
(function initDefaultUser() {
  try {
    const existing = localStorage.getItem(USERS_DB_KEY);
    if (!existing) {
      const demoUsers = [
        {
          id: 'usr-1001',
          fullName: 'Dr. Sarah Jenkins',
          email: 'demo@medicareplus.com',
          mobile: '9876543210',
          password: 'Password123',
          address: {
            street: '42 Health Park Avenue, Suite 4B',
            city: 'Bengaluru',
            state: 'Karnataka',
            pincode: '560001'
          },
          createdAt: new Date().toISOString()
        }
      ];
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(demoUsers));
    }
  } catch (e) {
    console.error('Error initializing demo user database', e);
  }
})();

function getCurrentUser() {
  try {
    const raw = localStorage.getItem(AUTH_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.error('Error reading current user', e);
    return null;
  }
}

function setCurrentUser(user) {
  if (user) {
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(AUTH_USER_KEY);
  }
  updateAuthUI();
}

function getAllRegisteredUsers() {
  try {
    const raw = localStorage.getItem(USERS_DB_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function loginUser(emailOrPhone, password) {
  const users = getAllRegisteredUsers();
  const inputClean = emailOrPhone.trim().toLowerCase();
  
  const user = users.find(u => 
    (u.email.toLowerCase() === inputClean || u.mobile === inputClean) &&
    u.password === password
  );

  if (!user) {
    return { success: false, message: 'Invalid email/mobile or password.' };
  }

  // Create active session without raw password
  const sessionUser = {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    mobile: user.mobile,
    address: user.address || {}
  };

  setCurrentUser(sessionUser);
  return { success: true, user: sessionUser };
}

function registerUser({ fullName, email, mobile, password }) {
  const users = getAllRegisteredUsers();
  const emailClean = email.trim().toLowerCase();
  const mobileClean = mobile.trim();

  // Validate existing
  const exists = users.some(u => u.email.toLowerCase() === emailClean || u.mobile === mobileClean);
  if (exists) {
    return { success: false, message: 'An account with this email or mobile already exists.' };
  }

  const newUser = {
    id: 'usr-' + Date.now(),
    fullName: fullName.trim(),
    email: emailClean,
    mobile: mobileClean,
    password: password,
    address: {},
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));

  // Automatically log in
  const sessionUser = {
    id: newUser.id,
    fullName: newUser.fullName,
    email: newUser.email,
    mobile: newUser.mobile,
    address: newUser.address
  };
  setCurrentUser(sessionUser);

  return { success: true, user: sessionUser };
}

function logoutUser() {
  setCurrentUser(null);
  if (typeof showToast === 'function') {
    showToast('You have been logged out securely.', 'info');
  }
  // Redirect to home if on dashboard/orders
  if (window.location.pathname.includes('orders.html')) {
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 500);
  } else {
    updateAuthUI();
  }
}

function updateAuthUI() {
  const user = getCurrentUser();
  const accountLinks = document.querySelectorAll('.header-account-link');
  
  accountLinks.forEach(link => {
    if (user) {
      const firstName = user.fullName.split(' ')[0];
      link.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span>${firstName}</span>
      `;
      link.setAttribute('href', 'orders.html');
      link.setAttribute('title', 'My Account & Orders');
    } else {
      link.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span>Sign In</span>
      `;
      link.setAttribute('href', 'login.html');
      link.setAttribute('title', 'Sign In or Register');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateAuthUI();
});
