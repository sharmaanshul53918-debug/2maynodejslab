const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/database');
const urlRoutes = require('./routes/urlRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/urls', urlRoutes);

// Home route
app.get('/', (req, res) => {
  res.json({ 
    message: 'URL Shortener API',
    endpoints: {
      create: 'POST /api/urls/shorten',
      redirect: 'GET /:shortId',
      getStats: 'GET /api/urls/:shortId/stats',
      deleteUrl: 'DELETE /api/urls/:shortId'
    }
  });
});

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`URL Shortener server running on port ${PORT}`);
});
