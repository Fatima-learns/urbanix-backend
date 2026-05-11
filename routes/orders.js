const router = require('express').Router();
const Order  = require('../models/Order');

// POST /api/orders  — Place a new order
router.post('/', async (req, res) => {
  try {
    const { customer, items, subtotal, shipping, total, paymentMethod } = req.body;

    // Basic validation
    if (!customer || !items || !items.length) {
      return res.status(400).json({ error: 'Customer info and items are required.' });
    }

    const order = await Order.create({
      customer, items, subtotal,
      shipping: shipping || (subtotal >= 1999 ? 0 : 99),
      total: total || subtotal,
      paymentMethod: paymentMethod || 'COD'
    });

    res.status(201).json({
      success: true,
      message: 'Order placed successfully! 🎉',
      orderId: order._id,
      order
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to place order.', detail: err.message });
  }
});

// GET /api/orders  — Get all orders (admin use)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, orders });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/orders/:id  — Get single order
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found.' });
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/orders/:id/status  — Update order status (admin)
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!order) return res.status(404).json({ error: 'Order not found.' });
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
