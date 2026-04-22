const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Grocery = require('./models/Grocery');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/grocerydb')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// API Routes
app.get('/api/groceries', async (req, res) => {
  try {
    const groceries = await Grocery.find();
    res.json(groceries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/groceries', async (req, res) => {
  try {
    const newGrocery = new Grocery({ name: req.body.name });
    const savedGrocery = await newGrocery.save();
    res.status(201).json(savedGrocery);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/groceries/:id', async (req, res) => {
  try {
    const grocery = await Grocery.findById(req.params.id);
    if (!grocery) return res.status(404).json({ error: 'Not found' });
    
    grocery.purchased = req.body.purchased !== undefined ? req.body.purchased : grocery.purchased;
    const updatedGrocery = await grocery.save();
    res.json(updatedGrocery);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/groceries/:id', async (req, res) => {
  try {
    await Grocery.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
