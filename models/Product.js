const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name:             { type: String, required: true },
  cat:              { type: String, required: true },
  category:         { type: String },   // bleach, naruto, spiderman etc.
  collectionLabel:  { type: String },   // "Bleach", "Naruto", "Spider-Man"
  mainCat:          { type: String },   // anime, marvel, valorant
  price:            { type: Number, required: true },
  badge:            { type: String, enum: ['new','hot','sale',null], default: null },
  sizes:            [{ type: String }],
  image:            { type: String },
  inStock:          { type: Boolean, default: true },
  featured:         { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);