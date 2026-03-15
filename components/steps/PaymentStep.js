// components/steps/PaymentStep.js
import { useState } from 'react';
import { useCheckout } from '../../context/CheckoutContext';

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI', icon: '📲', desc: 'Pay via any UPI app' },
  { id: 'card', label: 'Credit / Debit Card', icon: '💳', desc: 'All major cards accepted' },
  { id: 'cod', label: 'Cash on Delivery', icon: '💵', desc: 'Pay when order arrives' },
];

export default function PaymentStep() {
  const { cart, shippingAddress, setStep, subtotal, grandTotal } = useCheckout();
  const [selectedMethod, setSelectedMethod] = useState('upi');
  const [loading, setLoading] = useState(false);

  const handlePay = () => {
    setLoading(true);
    // Simulate payment processing
    setTimeout(() => {
      setLoading(false);
      setStep(4);
    }, 2000);
  };

  return (
    <div>
      <h1
        className="text-2xl sm:text-3xl font-semibold text-forest-900 mb-2"
        style={{ fontFamily: 'Fraunces, serif' }}
      >
        Review & Pay
      </h1>
      <p className="text-earth-500 text-sm mb-8">Almost there! Confirm your order details.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">

          {/* Order Items */}
          <div className="bg-white rounded-2xl border border-earth-200 p-5 sm:p-6">
            <h2 className="text-sm font-semibold text-forest-700 uppercase tracking-wide mb-4">
              Order Items
            </h2>
            <div className="space-y-3">
              {cart.cartItems.map((item) => (
                <div key={item.product_id} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-earth-100 overflow-hidden flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.product_name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center text-xl">🌿</div>';
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-forest-900 truncate">{item.product_name}</p>
                    <p className="text-xs text-earth-500">Qty: {item.quantity}</p>
                  </div>
                  <span className="text-sm font-semibold text-forest-800">
                    ₹{(item.product_price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-earth-100 space-y-1.5 text-sm">
              <div className="flex justify-between text-earth-600">
                <span>Subtotal</span><span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-earth-600">
                <span>Shipping</span><span>₹{cart.shipping_fee}</span>
              </div>
              <div className="flex justify-between font-bold text-forest-900 text-base pt-1">
                <span>Grand Total</span>
                <span style={{ fontFamily: 'Fraunces, serif' }}>₹{grandTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          {shippingAddress && (
            <div className="bg-white rounded-2xl border border-earth-200 p-5 sm:p-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-semibold text-forest-700 uppercase tracking-wide">
                  Delivering To
                </h2>
                <button
                  onClick={() => setStep(2)}
                  className="text-xs text-forest-600 hover:text-forest-800 underline"
                >
                  Edit
                </button>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-forest-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-sm">📍</span>
                </div>
                <div className="text-sm text-earth-700 space-y-0.5">
                  <p className="font-semibold text-forest-900">{shippingAddress.fullName}</p>
                  <p>{shippingAddress.email} · {shippingAddress.phone}</p>
                  <p>{shippingAddress.city}, {shippingAddress.state} — {shippingAddress.pinCode}</p>
                </div>
              </div>
            </div>
          )}

          {/* Payment Method */}
          <div className="bg-white rounded-2xl border border-earth-200 p-5 sm:p-6">
            <h2 className="text-sm font-semibold text-forest-700 uppercase tracking-wide mb-4">
              Payment Method
            </h2>
            <div className="space-y-3">
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method.id}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedMethod === method.id
                      ? 'border-forest-500 bg-forest-50'
                      : 'border-earth-200 hover:border-earth-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={method.id}
                    checked={selectedMethod === method.id}
                    onChange={() => setSelectedMethod(method.id)}
                    className="accent-forest-600"
                  />
                  <span className="text-xl">{method.icon}</span>
                  <div>
                    <p className="text-sm font-medium text-forest-900">{method.label}</p>
                    <p className="text-xs text-earth-500">{method.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right column CTA */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-2xl border border-earth-200 p-5">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-earth-600">Amount to Pay</span>
              <span
                className="text-2xl font-bold text-forest-800"
                style={{ fontFamily: 'Fraunces, serif' }}
              >
                ₹{grandTotal.toLocaleString('en-IN')}
              </span>
            </div>

            <button
              onClick={handlePay}
              disabled={loading}
              className="w-full bg-forest-600 hover:bg-forest-700 disabled:opacity-70 text-white font-semibold py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-forest-900/15"
            >
              {loading ? (
                <>
                  <svg className="w-5 h-5 animate-spin-slow" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Processing...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Pay Securely · ₹{grandTotal.toLocaleString('en-IN')}
                </>
              )}
            </button>

            <p className="text-center text-xs text-earth-400 mt-3 flex items-center justify-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              256-bit SSL encrypted
            </p>
          </div>

          <button
            onClick={() => setStep(2)}
            className="w-full text-sm text-earth-500 hover:text-forest-700 py-2 transition-colors flex items-center justify-center gap-1"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Address
          </button>
        </div>
      </div>
    </div>
  );
}
