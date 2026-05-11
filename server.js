const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();


app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(express.static('public'));


// This is the KEY line — makes images accessible via URL
app.use('/images', express.static('public/images'));


mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Error:', err));

app.use('/api/orders',   require('./routes/orders'));
app.use('/api/emails',   require('./routes/emails'));
app.use('/api/products', require('./routes/products'));


app.get('/api', (req, res) => {
  res.json({ message: 'Urbanix API running ✅', version: '1.0.0' });
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));