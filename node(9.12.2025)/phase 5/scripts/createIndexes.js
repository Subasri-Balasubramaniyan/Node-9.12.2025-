const mongoose = require("mongoose");
const User = require("../models/User");
const Course = require("../models/Course");

(async () => {
  await mongoose.connect("mongodb://127.0.0.1:27017/phase5");

  await User.collection.createIndex({ email: 1 }, { unique: true });
  await User.collection.createIndex({ role: 1, email: 1 });

  await Course.collection.createIndex({ title: "text", description: "text" });

  console.log("Indexes created successfully");
  mongoose.connection.close();
})();
