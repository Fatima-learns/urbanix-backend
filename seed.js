const mongoose = require('mongoose');
require('dotenv').config();

// ── SCHEMA ───────────────────────────────────────────────────────────────────
const productSchema = new mongoose.Schema({
  id:       { type: Number, required: true, unique: true },
  name:     { type: String, required: true },
  cat:      { type: String, required: true },
  catLabel: { type: String, required: true },
  price:    { type: Number, required: true, default: 499 },
  badge:    { type: String, default: null },
  sizes:    { type: [String], default: ['S','M','L','XL'] },
  image:    { type: String, required: true },
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);

// ── PRODUCT DATA ─────────────────────────────────────────────────────────────
const products = [

  // ── BLEACH ────────────────────────────────────────────────────────────────
  {
    id: 1,
    name: 'Bleach Tee — Vol.1',
    cat: 'tee',
    catLabel: 'Bleach',
    price: 499,
    badge: 'new',
    sizes: ['S','M','L','XL'],
    image: '/images/anime/bleach/anime1.png',
  },
  {
    id: 2,
    name: 'Bleach Tee — Vol.2',
    cat: 'tee',
    catLabel: 'Bleach',
    price: 499,
    badge: null,
    sizes: ['S','M','L','XL'],
    image: '/images/anime/bleach/anime2.png',
  },
  {
    id: 3,
    name: 'Bleach Tee — Vol.3',
    cat: 'tee',
    catLabel: 'Bleach',
    price: 499,
    badge: null,
    sizes: ['S','M','L','XL'],
    image: '/images/anime/bleach/anime3.png',
  },

  // ── DEMON SLAYER ──────────────────────────────────────────────────────────
  {
    id: 4,
    name: 'Demon Slayer Tee — DS1',
    cat: 'tee',
    catLabel: 'Demon Slayer',
    price: 499,
    badge: 'hot',
    sizes: ['S','M','L','XL'],
    image: '/images/anime/demon-slayer/ds1.png',
  },
  {
    id: 5,
    name: 'Demon Slayer Tee — DS2',
    cat: 'tee',
    catLabel: 'Demon Slayer',
    price: 499,
    badge: null,
    sizes: ['S','M','L','XL'],
    image: '/images/anime/demon-slayer/ds2.png',
  },
  {
    id: 6,
    name: 'Demon Slayer Tee — DS3',
    cat: 'tee',
    catLabel: 'Demon Slayer',
    price: 499,
    badge: null,
    sizes: ['S','M','L','XL'],
    image: '/images/anime/demon-slayer/ds3.png',
  },

  // ── JUJUTSU KAISEN ────────────────────────────────────────────────────────
  {
    id: 7,
    name: 'Jujutsu Kaisen Tee — JS1',
    cat: 'tee',
    catLabel: 'Jujutsu Kaisen',
    price: 499,
    badge: null,
    sizes: ['S','M','L','XL'],
    image: '/images/anime/jujutsu-kaisen/js1.png',
  },
  {
    id: 8,
    name: 'Jujutsu Kaisen Tee — JS2',
    cat: 'tee',
    catLabel: 'Jujutsu Kaisen',
    price: 499,
    badge: 'new',
    sizes: ['S','M','L','XL'],
    image: '/images/anime/jujutsu-kaisen/js2.png',
  },

  // ── NARUTO ────────────────────────────────────────────────────────────────
  {
    id: 9,
    name: 'Naruto Tee — N1',
    cat: 'tee',
    catLabel: 'Naruto',
    price: 499,
    badge: null,
    sizes: ['S','M','L','XL'],
    image: '/images/anime/naruto/narutoa/n1.png',
  },
  {
    id: 10,
    name: 'Naruto Tee — N2',
    cat: 'tee',
    catLabel: 'Naruto',
    price: 499,
    badge: null,
    sizes: ['S','M','L','XL'],
    image: '/images/anime/naruto/narutoa/n2.png',
  },
  {
    id: 11,
    name: 'Naruto Tee — N3',
    cat: 'tee',
    catLabel: 'Naruto',
    price: 499,
    badge: 'hot',
    sizes: ['S','M','L','XL'],
    image: '/images/anime/naruto/narutoa/n3.png',
  },
  {
    id: 12,
    name: 'Naruto Tee — N4',
    cat: 'tee',
    catLabel: 'Naruto',
    price: 499,
    badge: null,
    sizes: ['S','M','L','XL'],
    image: '/images/anime/naruto/narutoa/n4.png',
  },
  {
    id: 13,
    name: 'Naruto Tee — N5',
    cat: 'tee',
    catLabel: 'Naruto',
    price: 499,
    badge: null,
    sizes: ['S','M','L','XL'],
    image: '/images/anime/naruto/narutoa/n5.png',
  },
  {
    id: 14,
    name: 'Naruto Tee — N6',
    cat: 'tee',
    catLabel: 'Naruto',
    price: 499,
    badge: null,
    sizes: ['S','M','L','XL'],
    image: '/images/anime/naruto/narutoa/n6.png',
  },
  {
    id: 15,
    name: 'Naruto Tee — N7 Back',
    cat: 'tee',
    catLabel: 'Naruto',
    price: 499,
    badge: 'new',
    sizes: ['S','M','L','XL'],
    image: '/images/anime/naruto/narutoa/n7-back.png',
  },
  {
    id: 16,
    name: 'Naruto Tee — N7 Front',
    cat: 'tee',
    catLabel: 'Naruto',
    price: 499,
    badge: null,
    sizes: ['S','M','L','XL'],
    image: '/images/anime/naruto/narutoa/n7-front.png',
  },

  // ── ONE PIECE ─────────────────────────────────────────────────────────────
  {
    id: 17,
    name: 'One Piece Tee — OP1',
    cat: 'tee',
    catLabel: 'One Piece',
    price: 499,
    badge: null,
    sizes: ['S','M','L','XL'],
    image: '/images/anime/one-piece/op1.png',
  },
  {
    id: 18,
    name: 'One Piece Tee — OP2',
    cat: 'tee',
    catLabel: 'One Piece',
    price: 499,
    badge: 'hot',
    sizes: ['S','M','L','XL'],
    image: '/images/anime/one-piece/op2.png',
  },

  // ── SOLO LEVELLING ────────────────────────────────────────────────────────
  {
    id: 19,
    name: 'Solo Levelling Tee — SL1',
    cat: 'tee',
    catLabel: 'Solo Levelling',
    price: 499,
    badge: 'new',
    sizes: ['S','M','L','XL'],
    image: '/images/anime/solo-levelling/sl1.png',
  },

  // ── MARVEL / SPIDERMAN ────────────────────────────────────────────────────
  {
    id: 20,
    name: 'Spider-Man Tee 1',
    cat: 'tee',
    catLabel: 'Marvel',
    price: 499,
    badge: 'hot',
    sizes: ['S','M','L','XL'],
    image: '/images/marvel/spiderman/spiderman1.png',
  },
  {
    id: 21,
    name: 'Spider-Man Tee 2',
    cat: 'tee',
    catLabel: 'Marvel',
    price: 499,
    badge: null,
    sizes: ['S','M','L','XL'],
    image: '/images/marvel/spiderman/spiderman2.png',
  },
  {
    id: 22,
    name: 'Spider-Man Tee 3',
    cat: 'tee',
    catLabel: 'Marvel',
    price: 499,
    badge: null,
    sizes: ['S','M','L','XL'],
    image: '/images/marvel/spiderman/spiderman3.png',
  },

];

// ── SEED FUNCTION ─────────────────────────────────────────────────────────────
async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    await Product.deleteMany({});
    console.log('🗑 Cleared old products');

    await Product.insertMany(products);
    console.log(`🌱 ${products.length} products inserted successfully`);

    await mongoose.connection.close();
    console.log('✔ Done! Connection closed.');

  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
}

seed();