// components/CartItem.js
import { useCheckout } from '../context/CheckoutContext';

export default function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCheckout();

  return (
    <div className="flex items-center gap-4 py-5 border-b border-earth-100 last:border-0 animate-in">
      {/* Image */}
      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-earth-100 border border-earth-200">
        <img
          src={item.image}
          alt={item.product_name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center text-2xl">🌿</div>';
          }}
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-forest-900 text-sm sm:text-base leading-tight">
          {item.product_name}
        </h3>
        {item.description && (
          <p className="text-xs text-earth-500 mt-0.5">{item.description}</p>
        )}
        <p className="text-forest-700 font-semibold mt-1 text-sm sm:text-base">
          ₹{item.product_price.toLocaleString('en-IN')}
        </p>
      </div>

      {/* Quantity + Remove */}
      <div className="flex flex-col items-end gap-2">
        <div className="flex items-center gap-2 bg-forest-50 rounded-lg border border-forest-200 px-1">
          <button
            onClick={() => updateQuantity(item.product_id, -1)}
            className="w-7 h-7 flex items-center justify-center text-forest-700 hover:bg-forest-100 rounded-md transition-colors font-bold"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-5 text-center text-sm font-semibold text-forest-800">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.product_id, 1)}
            className="w-7 h-7 flex items-center justify-center text-forest-700 hover:bg-forest-100 rounded-md transition-colors font-bold"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <button
          onClick={() => removeItem(item.product_id)}
          className="text-xs text-earth-400 hover:text-red-500 transition-colors"
        >
          Remove
        </button>
      </div>

      {/* Line total (desktop) */}
      <div className="hidden sm:block w-20 text-right font-semibold text-forest-800">
        ₹{(item.product_price * item.quantity).toLocaleString('en-IN')}
      </div>
    </div>
  );
}
