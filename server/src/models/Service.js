const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      required: true,
      trim: true,
    },
    intervalMinutes: {
      type: Number,
      min: 1,
      max: 60,
      default: 5,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    failureThreshold: {
      type: Number,
      min: 1,
      default: 3,
    },
    currentStatus: {
      type: String,
      enum: ['up', 'down', 'unknown'],
      default: 'unknown',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Service', serviceSchema);