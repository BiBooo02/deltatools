const mongoose = require("mongoose");

// Admin sessions live in the database because on Vercel each request may be
// handled by a different server instance, which can't see another's memory.
const SessionSchema = new mongoose.Schema({
  _id: String, // SHA-256 hash of the session token
  // MongoDB removes the session automatically after 24 hours
  createdAt: { type: Date, default: Date.now, expires: 24 * 60 * 60 },
});

module.exports = mongoose.model("Session", SessionSchema);
