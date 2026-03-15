// pages/api/cart.js
// Mock API endpoint — simulates a backend returning cart data

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  // Simulate slight network delay (would be real DB call in production)
  const cartData = {
    cartItems: [
      {
        product_id: 101,
        product_name: "Bamboo Toothbrush (Pack of 4)",
        product_price: 299,
        quantity: 2,
        image: "https://via.placeholder.com/150/5ea05e/ffffff?text=🪥",
        description: "100% biodegradable bamboo handle",
      },
      {
        product_id: 102,
        product_name: "Reusable Cotton Produce Bags",
        product_price: 450,
        quantity: 1,
        image: "https://via.placeholder.com/150/96663a/ffffff?text=🛍️",
        description: "Set of 6 organic cotton mesh bags",
      },
    ],
    shipping_fee: 50,
    discount_applied: 0,
  };

  res.status(200).json(cartData);
}
