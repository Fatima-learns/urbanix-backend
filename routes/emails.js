const router  = require('express').Router();
const EmailSubscriber = require('../models/EmailSubscriber');

// POST /api/emails  — Subscribe to drop notifications
router.post('/', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required.' });

    // Check if already subscribed
    const existing = await EmailSubscriber.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(200).json({ success: true, message: "You're already on the list! 🔥" });
    }

    await EmailSubscriber.create({ email });
    res.status(201).json({
      success: true,
      message: "You're in! Welcome to the Urbanix family 🎉"
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.json({ success: true, message: "You're already subscribed!" });
    }
    res.status(500).json({ error: 'Something went wrong.', detail: err.message });
  }
});

// GET /api/emails  — Get all subscribers (admin)
router.get('/', async (req, res) => {
  try {
    const subs = await EmailSubscriber.find({ active: true }).sort({ subscribedAt: -1 });
    res.json({ success: true, count: subs.length, subscribers: subs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
