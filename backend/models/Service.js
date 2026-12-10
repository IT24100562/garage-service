const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: {
    en: { type: String, required: true },
    si: { type: String, required: true }
  },
  description: {
    en: { type: String, required: true },
    si: { type: String, required: true }
  },
  price: {
    type: Number,
    required: true
  },
  duration: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['wash', 'repair', 'paint', 'maintenance', 'cleaning'],
    required: true
  },
  image: {
    type: String,
    default: ''
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Service', serviceSchema);
