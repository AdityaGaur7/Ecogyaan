// components/StepIndicator.js
import { useCheckout } from '../context/CheckoutContext';

const STEPS = [
  { id: 1, label: 'Cart' },
  { id: 2, label: 'Address' },
  { id: 3, label: 'Payment' },
];

export default function StepIndicator() {
  const { step } = useCheckout();

  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {STEPS.map((s, i) => (
        <div key={s.id} className="flex items-center">
          {/* Circle */}
          <div className="flex flex-col items-center">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                step > s.id
                  ? 'step-done'
                  : step === s.id
                  ? 'step-active'
                  : 'step-inactive'
              }`}
            >
              {step > s.id ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                s.id
              )}
            </div>
            <span
              className={`mt-1 text-xs font-medium ${
                step >= s.id ? 'text-forest-700' : 'text-earth-400'
              }`}
            >
              {s.label}
            </span>
          </div>

          {/* Connector */}
          {i < STEPS.length - 1 && (
            <div
              className={`w-16 sm:w-24 h-0.5 mb-4 mx-1 transition-all duration-500 ${
                step > s.id ? 'bg-forest-500' : 'bg-earth-200'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
