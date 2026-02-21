require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/usermanagementapp';
const PORT = process.env.PORT || 4000;

// initial data setup if required
async function seed() {
  const User = require('./models/User');
  const count = await User.countDocuments();
  if (count === 0) {
    await User.create([
      { userId: 'admin', name: 'Administrator', password: 'admin123', role: 'admin' },
      { userId: 'user1', name: 'Demo User', password: 'user123', role: 'user' }
    ]);
    console.log('Seeded initial users: admin / user1');
  }
}

mongoose
  .connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log('Connected to MongoDB');
    // await seed();
    app.listen(PORT, () => console.log('Server listening on', PORT));
  })
  .catch((err) => {
    console.error('Mongo connection error', err);
  });
