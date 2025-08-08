import Stripe from 'stripe';

const stripe = new Stripe('your_stripe_secret_key');

// Function to create a payment
export const createPayment = async (amount: number, currency: string, source: string) => {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      payment_method: source,
      confirm: true
    });
    console.log('Payment created:', paymentIntent.id);
    return paymentIntent;
  } catch (error) {
    console.error('Error creating payment:', error);
    throw error;
  }
};