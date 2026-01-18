const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Имя продукта обязательно'],
  },
  price: {
    type: Number,
    required: [true, 'Цена обязательна'],
    min: [0, 'Цена не может быть отрицательной'],
  },
  description: {
    type: String,
    required: [true, 'Описание обязательно'],
  },
}, {
  timestamps: true, // Автоматически добавляет createdAt и updatedAt
});

module.exports = mongoose.model('Product', productSchema);