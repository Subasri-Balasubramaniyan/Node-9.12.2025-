const mongoose = require("mongoose");
const User = require("./models/User");
const Course = require("./models/Course");
const Lesson = require("./models/Lesson");

(async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect("mongodb://127.0.0.1:27017/phase5");
    console.log("✅ MongoDB Connected");

    // ---------------------------
    // Sample Queries to Test Indexes
    // ---------------------------

    console.time("EmailQuery");
    const user = await User.findOne({ email: "user500@gmail.com" });
    console.timeEnd("EmailQuery");

    console.log("User Found:", user?.email);

    console.time("RoleEmailQuery");
    const user2 = await User.findOne({ role: "student", email: "user400@gmail.com" });
    console.timeEnd("RoleEmailQuery");

    // Text Search on Courses
    console.time("TextSearch");
    const courses = await Course.find({ $text: { $search: "programming" } });
    console.timeEnd("TextSearch");

    console.log("Courses Found:", courses.length);

    mongoose.connection.close();
    console.log("🔌 MongoDB Disconnected");
  } catch (error) {
    console.error("❌ Error:", error);
  }
})();
