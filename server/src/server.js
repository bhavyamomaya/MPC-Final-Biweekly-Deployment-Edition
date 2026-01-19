require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes (Placeholder)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'TeamBoard Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
