// components/OrderSummary.js
import { useCheckout } from '../context/CheckoutContext';

export default function OrderSummary({ compact = false }) {
  const { cart, subtotal, grandTotal } = useCheckout();

  return (
    <div className={`bg-white rounded-2xl border border-earth-200 p-5 ${compact ? '' : 'sticky top-24'}`}>
      <h2
        className="text-base font-semibold text-forest-800 mb-4"
        style={{ fontFamily: 'Fraunces, serif' }}
      >
        Order Summary
      </h2>

      {!compact && (
        <div className="space-y-2 mb-4 pb-4 border-b border-earth-100">
          {cart.cartItems.map((item) => (
            <div key={item.product_id} className="flex justify-between items-start text-sm">
              <span className="text-earth-600 flex-1 pr-2 leading-tight">
                {item.product_name}{' '}
                <span className="text-earth-400">× {item.quantity}</span>
              </span>
              <span className="font-medium text-forest-800 whitespace-nowrap">
                ₹{(item.product_price * item.quantity).toLocaleString('en-IN')}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-earth-600">
          <span>Subtotal</span>
          <span>₹{subtotal.toLocaleString('en-IN')}</span>
        </div>
        <div className="flex justify-between text-earth-600">
          <span>Shipping</span>
          <span className={cart.shipping_fee === 0 ? 'text-forest-600 font-medium' : ''}>
            {cart.shipping_fee === 0 ? 'Free' : `₹${cart.shipping_fee}`}
          </span>
        </div>
        {cart.discount_applied > 0 && (
          <div className="flex justify-between text-forest-600">
            <span>Discount</span>
            <span>−₹{cart.discount_applied}</span>
          </div>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-earth-200 flex justify-between items-center">
        <span className="font-semibold text-forest-900">Total</span>
        <span
          className="text-xl font-bold text-forest-800"
          style={{ fontFamily: 'Fraunces, serif' }}
        >
          ₹{grandTotal.toLocaleString('en-IN')}
        </span>
      </div>

      <p className="mt-3 text-xs text-earth-400 text-center">
        🌿 Your purchase plants a tree
      </p>
    </div>
  );
}
