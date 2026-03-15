// pages/_app.js
import '../styles/globals.css';
import { CheckoutProvider } from '../context/CheckoutContext';

export default function App({ Component, pageProps }) {
  const { cartData, ...rest } = pageProps;

  return (
    <CheckoutProvider initialCart={cartData || { cartItems: [], shipping_fee: 50, discount_applied: 0 }}>
      <Component {...rest} />
    </CheckoutProvider>
  );
}
