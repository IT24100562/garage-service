const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const serviceRoutes = require('../routes/serviceRoutes');
const appointmentRoutes = require('../routes/appointmentRoutes');
const contactRoutes = require('../routes/contactRoutes');

// Load environment variables
dotenv.config();

// Create Express app
const app = express();

// Middleware
const allowedOrigins = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(',').map((origin) => origin.trim())
  : true;

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
const mongodbUri = process.env.MONGODB_URI || '';
const mongodbScheme = mongodbUri.startsWith('mongodb+srv://')
  ? 'mongodb+srv://'
  : mongodbUri.startsWith('mongodb://')
    ? 'mongodb://'
    : 'unknown';
let mongodbHostname = null;

if (mongodbScheme !== 'unknown') {
  try {
    mongodbHostname = new URL(mongodbUri).hostname || null;
  } catch {
    mongodbHostname = null;
  }
}

console.info('MongoDB URI diagnostics', {
  configured: Boolean(mongodbUri),
  scheme: mongodbScheme,
  hostnamePresent: Boolean(mongodbHostname),
  hostname: mongodbHostname,
});

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/services', serviceRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/contact', contactRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

module.exports = app;