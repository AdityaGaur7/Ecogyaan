// components/steps/AddressStep.js
import { useState } from 'react';
import { useCheckout } from '../../context/CheckoutContext';
import OrderSummary from '../OrderSummary';

const INDIAN_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat',
  'Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh',
  'Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab',
  'Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh',
  'Uttarakhand','West Bengal','Delhi','Jammu & Kashmir','Ladakh',
];

const INITIAL = {
  fullName: '', email: '', phone: '', pinCode: '', city: '', state: '',
};

function InputField({ label, name, value, onChange, error, type = 'text', placeholder, maxLength }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-forest-700 mb-1.5 uppercase tracking-wide">
        {label} <span className="text-red-400 normal-case font-normal">*</span>
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        className={`w-full border rounded-xl px-4 py-3 text-sm text-forest-900 bg-white transition-all placeholder:text-earth-300 ${
          error ? 'border-red-400 bg-red-50' : 'border-earth-200 hover:border-earth-300'
        }`}
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}

export default function AddressStep() {
  const { setStep, setShippingAddress } = useCheckout();
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = (data) => {
    const e = {};
    if (!data.fullName.trim()) e.fullName = 'Full name is required';
    else if (data.fullName.trim().length < 3) e.fullName = 'Name must be at least 3 characters';

    if (!data.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'Enter a valid email address';

    if (!data.phone.trim()) e.phone = 'Phone number is required';
    else if (!/^[6-9]\d{9}$/.test(data.phone.replace(/\s/g, '')))
      e.phone = 'Enter a valid 10-digit Indian mobile number';

    if (!data.pinCode.trim()) e.pinCode = 'PIN code is required';
    else if (!/^\d{6}$/.test(data.pinCode)) e.pinCode = 'PIN code must be 6 digits';

    if (!data.city.trim()) e.city = 'City is required';
    if (!data.state) e.state = 'Please select a state';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const newErrors = validate({ ...form, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const newErrors = validate(form);
    setErrors((prev) => ({ ...prev, [name]: newErrors[name] }));
  };

  const handleSubmit = () => {
    const allTouched = Object.keys(INITIAL).reduce((a, k) => ({ ...a, [k]: true }), {});
    setTouched(allTouched);
    const newErrors = validate(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setShippingAddress(form);
      setStep(3);
    }
  };

  return (
    <div>
      <h1
        className="text-2xl sm:text-3xl font-semibold text-forest-900 mb-2"
        style={{ fontFamily: 'Fraunces, serif' }}
      >
        Shipping Address
      </h1>
      <p className="text-earth-500 text-sm mb-8">Where should we deliver your order?</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-earth-200 p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <InputField
                label="Full Name"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.fullName}
                placeholder="Priya Sharma"
              />
            </div>

            <InputField
              label="Email Address"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.email}
              placeholder="priya@example.com"
            />

            <InputField
              label="Phone Number"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.phone}
              placeholder="98765 43210"
              maxLength={10}
            />

            <InputField
              label="PIN Code"
              name="pinCode"
              value={form.pinCode}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.pinCode}
              placeholder="110001"
              maxLength={6}
            />

            <InputField
              label="City"
              name="city"
              value={form.city}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.city}
              placeholder="Mumbai"
            />

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-forest-700 mb-1.5 uppercase tracking-wide">
                State <span className="text-red-400 normal-case font-normal">*</span>
              </label>
              <select
                name="state"
                value={form.state}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`w-full border rounded-xl px-4 py-3 text-sm text-forest-900 bg-white transition-all ${
                  errors.state ? 'border-red-400 bg-red-50' : 'border-earth-200 hover:border-earth-300'
                }`}
              >
                <option value="">Select your state</option>
                {INDIAN_STATES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              {errors.state && <p className="text-xs text-red-500 mt-1">{errors.state}</p>}
            </div>
          </div>
        </div>

        {/* Summary + Nav */}
        <div className="lg:col-span-1 space-y-4">
          <OrderSummary compact />
          <button
            onClick={handleSubmit}
            className="w-full bg-forest-600 hover:bg-forest-700 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-md shadow-forest-900/10"
          >
            Continue to Payment
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button
            onClick={() => setStep(1)}
            className="w-full text-sm text-earth-500 hover:text-forest-700 py-2 transition-colors flex items-center justify-center gap-1"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
