const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  text: {
    type: String,
    required: [true, 'Текст отзыва обязателен'],
  },
  rating: {
    type: Number,
    required: [true, 'Рейтинг обязателен'],
    min: 1,
    max: 5,
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Review', reviewSchema);