// context/CheckoutContext.js
import { createContext, useContext, useState } from 'react';

const CheckoutContext = createContext(null);

export function CheckoutProvider({ children, initialCart }) {
  const [cart, setCart] = useState(initialCart);
  const [shippingAddress, setShippingAddress] = useState(null);
  const [step, setStep] = useState(1); // 1=cart, 2=address, 3=payment, 4=success

  // Cart helpers
  const updateQuantity = (productId, delta) => {
    setCart((prev) => ({
      ...prev,
      cartItems: prev.cartItems
        .map((item) =>
          item.product_id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0),
    }));
  };

  const removeItem = (productId) => {
    setCart((prev) => ({
      ...prev,
      cartItems: prev.cartItems.filter((item) => item.product_id !== productId),
    }));
  };

  // Derived totals
  const subtotal = cart.cartItems.reduce(
    (sum, item) => sum + item.product_price * item.quantity,
    0
  );
  const grandTotal = subtotal + cart.shipping_fee - cart.discount_applied;

  return (
    <CheckoutContext.Provider
      value={{
        cart,
        shippingAddress,
        setShippingAddress,
        step,
        setStep,
        updateQuantity,
        removeItem,
        subtotal,
        grandTotal,
      }}
    >
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const ctx = useContext(CheckoutContext);
  if (!ctx) throw new Error('useCheckout must be used within CheckoutProvider');
  return ctx;
}
