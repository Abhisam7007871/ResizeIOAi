const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const subscriptionService = {
  createSubscription: async (userId, plan) => {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{ price: plan === 'premium' ? 'price_123' : 'price_456', quantity: 1 }],
      mode: 'subscription',
      success_url: `${process.env.CLIENT_URL}/success`,
      cancel_url: `${process.env.CLIENT_URL}/cancel`,
    });
    return session.url;
  },
  checkSubscription: async (userId) => {
    // Fetch user from DB and check plan
    return { isPremium: Math.random() > 0.5 }; // Placeholder
  },
};

module.exports = subscriptionService;