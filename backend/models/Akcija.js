const mongoose = require("mongoose");

// Single-document collection: the current "AKCIJA" (sale) page.
// Images are stored inline as compressed data URLs, so replacing the
// document on save removes the old images from the database.
const AkcijaSchema = new mongoose.Schema(
  {
    naslov: { type: String, default: "" },
    tekst: { type: String, default: "" },
    slike: { type: [String], default: [] },
    aktivna: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Akcija", AkcijaSchema);
