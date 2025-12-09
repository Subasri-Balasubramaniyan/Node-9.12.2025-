const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  content: String,
  duration: Number, // in minutes
});

// Optional index to improve searches on lessons
lessonSchema.index({ title: 1 });

module.exports = mongoose.model("Lesson", lessonSchema);
