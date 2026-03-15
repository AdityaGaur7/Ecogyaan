// components/steps/SuccessStep.js
import { useCheckout } from '../../context/CheckoutContext';

export default function SuccessStep() {
  const { shippingAddress, grandTotal } = useCheckout();

  const orderId = `ECO-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="max-w-lg mx-auto text-center animate-in py-8">
      {/* Success animation */}
      <div className="relative inline-flex items-center justify-center mb-8">
        <div className="w-24 h-24 bg-forest-100 rounded-full flex items-center justify-center">
          <div className="w-16 h-16 bg-forest-500 rounded-full flex items-center justify-center shadow-lg shadow-forest-700/25">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
        {/* Decorative dots */}
        {['top-0 right-4', 'top-4 -right-2', 'bottom-0 left-4', 'bottom-4 -left-2'].map((pos, i) => (
          <div
            key={i}
            className={`absolute ${pos} w-2.5 h-2.5 bg-earth-300 rounded-full`}
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>

      <h1
        className="text-3xl sm:text-4xl font-semibold text-forest-900 mb-3"
        style={{ fontFamily: 'Fraunces, serif' }}
      >
        Order Successful! 🌿
      </h1>
      <p className="text-earth-600 mb-8 leading-relaxed">
        Thank you for choosing sustainable! Your order has been placed and
        will be delivered to {shippingAddress?.city || 'your address'} soon.
      </p>

      {/* Order details card */}
      <div className="bg-white rounded-2xl border border-earth-200 p-6 mb-6 text-left">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-earth-400 text-xs uppercase tracking-wide mb-1">Order ID</p>
            <p className="font-semibold text-forest-900 font-mono">{orderId}</p>
          </div>
          <div>
            <p className="text-earth-400 text-xs uppercase tracking-wide mb-1">Amount Paid</p>
            <p className="font-semibold text-forest-900" style={{ fontFamily: 'Fraunces, serif' }}>
              ₹{grandTotal.toLocaleString('en-IN')}
            </p>
          </div>
          <div>
            <p className="text-earth-400 text-xs uppercase tracking-wide mb-1">Estimated Delivery</p>
            <p className="font-medium text-forest-800">5–7 business days</p>
          </div>
          <div>
            <p className="text-earth-400 text-xs uppercase tracking-wide mb-1">Shipping To</p>
            <p className="font-medium text-forest-800 truncate">{shippingAddress?.city}, {shippingAddress?.state}</p>
          </div>
        </div>
      </div>

      {/* Eco impact */}
      <div className="bg-forest-50 border border-forest-200 rounded-2xl p-5 mb-8">
        <p className="text-forest-800 font-medium text-sm mb-1">🌳 Your eco-impact</p>
        <p className="text-xs text-forest-600">
          This order saves approximately 120g of plastic and supports 2 local artisans.
          A tree will be planted in your name.
        </p>
      </div>

      <button
        onClick={() => window.location.reload()}
        className="inline-flex items-center gap-2 bg-forest-600 hover:bg-forest-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-all shadow-md shadow-forest-900/10"
      >
        Continue Shopping
      </button>
    </div>
  );
}
