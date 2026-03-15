// pages/index.js
import Layout from '../components/Layout';
import StepIndicator from '../components/StepIndicator';
import CartStep from '../components/steps/CartStep';
import AddressStep from '../components/steps/AddressStep';
import PaymentStep from '../components/steps/PaymentStep';
import SuccessStep from '../components/steps/SuccessStep';
import { useCheckout } from '../context/CheckoutContext';

function CheckoutFlow() {
  const { step } = useCheckout();

  return (
    <Layout>
      {step < 4 && <StepIndicator />}
      {step === 1 && <CartStep />}
      {step === 2 && <AddressStep />}
      {step === 3 && <PaymentStep />}
      {step === 4 && <SuccessStep />}
    </Layout>
  );
}

export default function Home() {
  return <CheckoutFlow />;
}

// SSR: Fetch cart data from our mock API at request time
export async function getServerSideProps(context) {
  try {
    // Use absolute URL for server-side fetch
    const protocol = context.req.headers['x-forwarded-proto'] || 'http';
    const host = context.req.headers.host;
    const res = await fetch(`${protocol}://${host}/api/cart`);

    if (!res.ok) throw new Error('Failed to fetch cart');

    const cartData = await res.json();

    return {
      props: { cartData },
    };
  } catch (err) {
    console.error('SSR cart fetch error:', err);
    // Fallback to hardcoded mock data if fetch fails
    return {
      props: {
        cartData: {
          cartItems: [
            {
              product_id: 101,
              product_name: 'Bamboo Toothbrush (Pack of 4)',
              product_price: 299,
              quantity: 2,
              image: 'https://via.placeholder.com/150/5ea05e/ffffff?text=🪥',
              description: '100% biodegradable bamboo handle',
            },
            {
              product_id: 102,
              product_name: 'Reusable Cotton Produce Bags',
              product_price: 450,
              quantity: 1,
              image: 'https://via.placeholder.com/150/96663a/ffffff?text=🛍️',
              description: 'Set of 6 organic cotton mesh bags',
            },
          ],
          shipping_fee: 50,
          discount_applied: 0,
        },
      },
    };
  }
}
