const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

mongoose.connect('mongodb://localhost:27017/productdb')
  .then(() => console.log('Подключено к MongoDB'))
  .catch(err => console.error('Ошибка подключения:', err));
// Middleware
app.use(bodyParser.json());
app.use(express.static('public')); // Для фронтенда (index.html)

// Роуты
const productRoutes = require('./routes/products');
const reviewRoutes = require('./routes/reviews');
app.use('/products', productRoutes);
app.use('/reviews', reviewRoutes);

// Главная страница (фронтенд)
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Запуск сервера
app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});