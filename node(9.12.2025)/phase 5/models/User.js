const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    unique: true, // Unique index
  },
  role: String
});

// Compound index added here
userSchema.index({ role: 1, email: 1 });

module.exports = mongoose.model("User", userSchema);
