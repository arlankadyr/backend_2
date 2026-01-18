const express = require('express');
const router = express.Router();
const Review = require('../models/Arlan');

// POST: Создать отзыв
router.post('/', async (req, res) => {
  try {
    const review = new Review(req.body);
    await review.save();
    res.status(201).json(review);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// GET: Все отзывы
router.get('/', async (req, res) => {
  try {
    const reviews = await Review.find().populate('product');
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// GET: Отзыв по ID
router.get('/:id', async (req, res) => {
  try {
    const review = await Review.findById(req.params.id).populate('product');
    if (!review) {
      return res.status(404).json({ error: 'Отзыв не найден' });
    }
    res.json(review);
  } catch (err) {
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// PUT: Обновить отзыв
router.put('/:id', async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('product');
    if (!review) {
      return res.status(404).json({ error: 'Отзыв не найден' });
    }
    res.json(review);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

// DELETE: Удалить отзыв
router.delete('/:id', async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) {
      return res.status(404).json({ error: 'Отзыв не найден' });
    }
    res.json({ message: 'Отзыв удален' });
  } catch (err) {
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

module.exports = router;