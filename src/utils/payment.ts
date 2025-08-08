import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2020-08-27'
});

export async function createCustomer(email: string) {
  return stripe.customers.create({ email });
}

export async function processPayment(amount: number, currency: string, source: string, customer: string) {
  return stripe.charges.create({
    amount,
    currency,
    source,
    customer
  });
}