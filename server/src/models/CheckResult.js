const mongoose = require('mongoose');

const checkResultSchema = new mongoose.Schema(
  {
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      required: true,
    },
    statusCode: {
      type: Number,
    },
    latencyMs: {
      type: Number,
    },
    success: {
      type: Boolean,
      required: true,
    },
    error: {
      type: String,
      default: '',
    },
    checkedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Compound index on { service: 1, checkedAt: -1 }
checkResultSchema.index({ service: 1, checkedAt: -1 });

// TTL index on checkedAt that expires documents after 7 days
checkResultSchema.index({ checkedAt: 1 }, { expireAfterSeconds: 604800 });

module.exports = mongoose.model('CheckResult', checkResultSchema);