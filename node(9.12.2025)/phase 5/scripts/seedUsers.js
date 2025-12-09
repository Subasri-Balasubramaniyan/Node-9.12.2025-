const mongoose = require("mongoose");
const User = require("../models/User");

(async () => {
  await mongoose.connect("mongodb://127.0.0.1:27017/phase5");

  const data = [];
  for (let i = 1; i <= 1000; i++) {
    data.push({
      name: "User" + i,
      email: `user${i}@gmail.com`,
      role: i % 2 === 0 ? "student" : "instructor"
    });
  }

  await User.insertMany(data);
  console.log("1000 Users Inserted");
  process.exit();
})();
