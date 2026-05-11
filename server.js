const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(express.static('public'));

// Serve images
app.use('/images', express.static('public/images'));

// Routes
app.use('/api/orders', require('./routes/orders'));
app.use('/api/emails', require('./routes/emails'));
app.use('/api/products', require('./routes/products'));

// Test Route
app.get('/api', (req, res) => {
  res.json({
    message: 'Urbanix API running ✅',
    version: '1.0.0'
  });
});

// MongoDB Connection + Start Server
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ MongoDB Connected');

  const PORT = process.env.PORT || 3001;

  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
})
.catch((err) => {
  console.error('❌ MongoDB Error:', err);
});
