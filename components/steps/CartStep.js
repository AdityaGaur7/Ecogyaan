// components/steps/CartStep.js
import { useCheckout } from '../../context/CheckoutContext';
import CartItem from '../CartItem';
import OrderSummary from '../OrderSummary';

export default function CartStep() {
  const { cart, setStep, grandTotal } = useCheckout();
  const isEmpty = cart.cartItems.length === 0;

  return (
    <div>
      <h1
        className="text-2xl sm:text-3xl font-semibold text-forest-900 mb-2"
        style={{ fontFamily: 'Fraunces, serif' }}
      >
        Your Cart
      </h1>
      <p className="text-earth-500 text-sm mb-8">
        {isEmpty
          ? 'Your cart is empty.'
          : `${cart.cartItems.reduce((s, i) => s + i.quantity, 0)} items ready for checkout`}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-earth-200 px-5">
            {isEmpty ? (
              <div className="py-16 text-center">
                <div className="text-5xl mb-4">🛒</div>
                <p className="text-earth-500">Nothing here yet!</p>
              </div>
            ) : (
              cart.cartItems.map((item) => (
                <CartItem key={item.product_id} item={item} />
              ))
            )}
          </div>

          {/* Eco badge */}
          <div className="mt-4 flex items-center gap-3 bg-forest-50 border border-forest-200 rounded-xl px-4 py-3">
            <span className="text-xl">♻️</span>
            <p className="text-xs text-forest-700">
              All products are eco-certified and shipped in plastic-free packaging.
            </p>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <OrderSummary />
          <button
            disabled={isEmpty}
            onClick={() => setStep(2)}
            className="mt-4 w-full bg-forest-600 hover:bg-forest-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-md shadow-forest-900/10"
          >
            Proceed to Checkout
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
