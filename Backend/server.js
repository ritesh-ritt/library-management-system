const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());          
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));


mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('✅  MongoDB connected successfully'))
  .catch((err) => console.error('❌  MongoDB connection error:', err));

const consumerRoutes = require('./routes/consumers');
const menuRoutes     = require('./routes/menu');

app.use('/api/consumers', consumerRoutes);
app.use('/api/menu',      menuRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'What\'s Fare is Fair API is running 🍽️' });
});

app.listen(PORT, () => {
  console.log(`🚀  Server running on http://localhost:${PORT}`);
});
