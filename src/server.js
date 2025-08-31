const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/bun_api', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch((error) => console.error('MongoDB connection error:', error));

// Routes
const grievanceRoutes = require('./routes/grievanceRoutes');
const notificationRoutes = require('./routes/notifications');
app.use('/api/grievances', grievanceRoutes);
app.use('/api/notifications', notificationRoutes);


// Basic route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Grievance Tracker API is running!',
    endpoints: {
      'GET /api/grievances': 'Get all grievances',
      'POST /api/grievances': 'Create a new grievance',
      'GET /api/grievances/:id': 'Get a specific grievance',
      'PUT /api/grievances/:id': 'Update a grievance',
      'DELETE /api/grievances/:id': 'Delete a grievance'
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
