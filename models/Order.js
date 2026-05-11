const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  name:  { type: String, required: true },
  price: { type: Number, required: true },
  qty:   { type: Number, required: true, min: 1 },
  size:  { type: String, required: true },
  cat:   { type: String },
  image: { type: String }
});

const orderSchema = new mongoose.Schema({
  // Customer info
  customer: {
    name:    { type: String, required: true },
    email:   { type: String, required: true },
    phone:   { type: String, required: true },
    address: {
      line1:   { type: String, required: true },
      city:    { type: String, required: true },
      state:   { type: String, required: true },
      pincode: { type: String, required: true },
    }
  },

  // Cart items
  items: [orderItemSchema],

  // Totals
  subtotal:  { type: Number, required: true },
  shipping:  { type: Number, default: 0 },      // free above ₹1999
  total:     { type: Number, required: true },

  // Status
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
    default: 'pending'
  },

  // Payment
  paymentMethod: { type: String, default: 'COD' },
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },

  // Auto timestamps
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
