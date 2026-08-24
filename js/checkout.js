/**
 * MediCare Plus - Checkout & Order Processing Flow
 */

const ORDERS_STORAGE_KEY = 'medicare_plus_orders_v1';

// Seed demo orders if none exist
(function initDemoOrders() {
  try {
    const existing = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!existing) {
      const sampleOrders = [
        {
          orderId: 'MC10245',
          date: '2026-08-20T10:30:00Z',
          items: [
            {
              id: 'med-001',
              name: 'Paracetamol 500mg Tablets (Strip of 15)',
              price: 52,
              quantity: 2,
              image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80'
            },
            {
              id: 'med-002',
              name: 'Vitamin C 1000mg + Zinc Effervescent (20 Tabs)',
              price: 299,
              quantity: 1,
              image: 'https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=600&q=80'
            }
          ],
          totalAmount: 403,
          deliveryFee: 0,
          status: 'Shipped', // Options: 'Placed', 'Confirmed', 'Packed', 'Shipped', 'Delivered'
          paymentMethod: 'UPI (Google Pay)',
          deliveryAddress: {
            fullName: 'Dr. Sarah Jenkins',
            mobile: '9876543210',
            address: '42 Health Park Avenue, Suite 4B',
            city: 'Bengaluru',
            state: 'Karnataka',
            pincode: '560001'
          },
          estimatedDelivery: 'Tomorrow by 2:00 PM'
        }
      ];
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(sampleOrders));
    }
  } catch (e) {
    console.error('Error initializing demo orders', e);
  }
})();

function getAllOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveOrder(order) {
  const orders = getAllOrders();
  orders.unshift(order); // Newest first
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
}

function generateOrderId() {
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  return `MC${randomNum}`;
}

function placeOrder({ addressData, deliveryMethod, paymentMethod }) {
  const cart = getCart();
  if (cart.length === 0) {
    return { success: false, message: 'Your cart is currently empty.' };
  }

  const totals = getCartTotals();
  const deliveryCost = deliveryMethod === 'express' ? 99 : totals.deliveryCharge;
  const finalAmount = totals.subtotal + deliveryCost;

  const newOrder = {
    orderId: generateOrderId(),
    date: new Date().toISOString(),
    items: [...cart],
    subtotal: totals.subtotal,
    deliveryFee: deliveryCost,
    totalAmount: finalAmount,
    status: 'Confirmed', // Fresh order starts as Confirmed
    paymentMethod: paymentMethod || 'Cash on Delivery (COD)',
    deliveryAddress: addressData,
    deliveryMethod: deliveryMethod === 'express' ? 'Express Delivery (Within 4 Hours)' : 'Standard Delivery (1-2 Days)',
    estimatedDelivery: deliveryMethod === 'express' ? 'Today within 4 hours' : 'Tomorrow by 5:00 PM'
  };

  saveOrder(newOrder);
  clearCart();

  return { success: true, order: newOrder };
}
