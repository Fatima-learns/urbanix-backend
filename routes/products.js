// routes/products.js
const express = require('express');
const router  = express.Router();
const Product = require('../models/Product');

// ── SEED (run once to populate MongoDB) ─────────────────────────────────────
// POST /api/products/seed
router.post('/seed', async (req, res) => {
  try {
    await Product.deleteMany({});   // clear existing

    const products = [
      { id:1, name:'Anime Graphic Tee Vol.1', cat:'tee', catLabel:'Anime Tee', price:499, badge:'new',  sizes:['XS','S','M','L','XL','XXL'], image:'anime1.png' },
      { id:2, name:'Anime Graphic Tee Vol.2', cat:'tee', catLabel:'Anime Tee', price:499, badge:'hot',  sizes:['XS','S','M','L','XL','XXL'], image:'anime2.png' },
      { id:3, name:'Anime Graphic Tee Vol.3', cat:'tee', catLabel:'Anime Tee', price:499, badge:null,   sizes:['XS','S','M','L','XL','XXL'], image:'anime3.png' },
      { id:4, name:'Anime Graphic Tee Vol.4', cat:'tee', catLabel:'Anime Tee', price:499, badge:'sale', sizes:['XS','S','M','L','XL','XXL'], image:'anime4.png' },
      { id:5, name:'Anime Graphic Tee Vol.5', cat:'tee', catLabel:'Anime Tee', price:499, badge:null,   sizes:['XS','S','M','L','XL','XXL'], image:'anime5.png' },
      { id:6, name:'Anime Graphic Tee Vol.6', cat:'tee', catLabel:'Anime Tee', price:499, badge:'new',  sizes:['XS','S','M','L','XL','XXL'], image:'anime6.png' },
      { id:7, name:'Anime Graphic Tee Vol.7', cat:'tee', catLabel:'Anime Tee', price:499, badge:null,   sizes:['XS','S','M','L','XL','XXL'], image:'anime7.png' },
    ];

    await Product.insertMany(products);
    res.json({ success: true, message: `${products.length} products seeded.` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET ALL (with optional filter & sort) ───────────────────────────────────
// GET /api/products?cat=tee&sort=price-asc
router.get('/', async (req, res) => {
  try {
    const { cat, sort } = req.query;
    const query = {};
    if (cat && cat !== 'all') query.cat = cat;

    let sortObj = {};
    if (sort === 'price-asc')  sortObj = { price:  1 };
    if (sort === 'price-desc') sortObj = { price: -1 };
    if (sort === 'name-asc')   sortObj = { name:   1 };

    const products = await Product.find(query).sort(sortObj);
    res.json({ success: true, products });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET ONE ─────────────────────────────────────────────────────────────────
// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findOne({ id: Number(req.params.id) });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json({ success: true, product });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;