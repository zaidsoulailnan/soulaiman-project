const express = require('express');
const bodyParser = require('body-parser');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || 'sk_test');
const app = express();
app.use(bodyParser.json());

app.post('/webhook', (req, res) => {
  console.log('Stripe webhook received:', req.body);
  res.sendStatus(200);
});

app.listen(4242, ()=>console.log('Stripe service listening on 4242'));
