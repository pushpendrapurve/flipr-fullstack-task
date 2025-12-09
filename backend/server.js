const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const projectRoutes = require('./routes/projectRoutes');
const clientRoutes = require('./routes/clientRoutes');
const contactRoutes = require('./routes/contactRoutes');
const subscriberRoutes = require('./routes/subscriberRoutes');

const app = express();


app.use(cors());
app.use(express.json());

// MongoDB Connection
const connectDB = async () => {
  try {
   
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/flipr-task');
    console.log('MongoDB Connected Successfully');
    
    
  } catch (error) {
    console.error('MongoDB Connection Error:', error.message);
    console.log('Tip: Make sure MongoDB is running locally or check your connection string');
  }
};

// Connect to database
connectDB();

// Database connection events
mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to DB');
});

mongoose.connection.on('error', (err) => {
  console.log('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected from DB');
});

// Use Routes
app.use('/api/projects', projectRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/subscribe', subscriberRoutes);

// Test MongoDB Connection Route
app.get('/api/db-status', (req, res) => {
  const dbStatus = mongoose.connection.readyState;
  let statusText = '';
  
  switch(dbStatus) {
    case 0: statusText = 'Disconnected'; break;
    case 1: statusText = 'Connected'; break;
    case 2: statusText = 'Connecting'; break;
    case 3: statusText = 'Disconnecting'; break;
    default: statusText = 'Unknown';
  }
  
  res.json({
    success: dbStatus === 1,
    message: dbStatus === 1 ? 'Database is connected' : 'Database is not connected',
    status: statusText,
    dbName: mongoose.connection.name,
    host: mongoose.connection.host,
    port: mongoose.connection.port,
    timestamp: new Date().toISOString()
  });
});


app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.originalUrl,
    availableEndpoints: [
      '/', 
      '/api/test', 
      '/api/db-status',
      '/api/projects',
      '/api/clients',
      '/api/contact',
      '/api/subscribe'
    ]
  });
});

// Server start
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`Server running on: http://localhost:${PORT}`);
  
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('Shutting down server...');
  mongoose.connection.close();
  server.close(() => {
    console.log('Server shut down successfully');
    process.exit(0);
  });
});