const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  title: String,
  description: String,
lessons: [{ type: mongoose.Schema.Types.ObjectId, ref: "Lesson" }]   /* Referenced relationship */
});

// Text index
courseSchema.index({ title: "text", description: "text" });

module.exports = mongoose.model("Course", courseSchema);
