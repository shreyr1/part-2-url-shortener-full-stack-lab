const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
  longUrl: {
    type: String,
    required: true
  },
  shortId: {
    type: String,
    required: true,
    unique: true
  },
  accessCount: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model('Url', urlSchema);
