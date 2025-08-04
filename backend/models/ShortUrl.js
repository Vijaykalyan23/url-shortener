const mongoose = require('mongoose');

const shortUrlSchema = new mongoose.Schema({
  url: String,
  shortcode: { type: String, unique: true },
  createdAt: { type: Date, default: Date.now },
  expiry: Date,
  clicks: [{
    timestamp: Date,
    referrer: String,
    location: String
  }]
});

module.exports = mongoose.model('ShortUrl', shortUrlSchema);
