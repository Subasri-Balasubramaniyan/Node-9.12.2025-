const mongoose = require("mongoose");
const User = require("../models/User");
const Course = require("../models/Course");

(async () => {
  await mongoose.connect("mongodb://127.0.0.1:27017/phase5");
  console.log("DB Connected");

  console.time("WithoutIndex");
  await User.find({ email: "user500@gmail.com" });
  console.timeEnd("WithoutIndex");

  console.time("WithIndex");
  await User.find({ email: "user500@gmail.com" }).hint({ email: 1 });
  console.timeEnd("WithIndex");

  mongoose.connection.close();
})();
