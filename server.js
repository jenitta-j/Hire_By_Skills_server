const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

const app = express();

// Connect to database (non-blocking)
connectDB().catch(() => {
  console.log('Database connection failed, using fallback mode');
});

// Middleware
app.use(cors());
app.use(express.json());

// Always use fallback routes for reliability
app.use('/api', require('./routes/fallbackRoutes'));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'HireBySkill API is running!' });
});

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});