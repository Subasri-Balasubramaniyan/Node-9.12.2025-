const mongoose = require("mongoose");

(async () => {
  await mongoose.connect("mongodb://127.0.0.1:27017/phase5");

  await mongoose.connection.collection("users").dropIndex("email_1");
  console.log("Dropped email index");

  mongoose.connection.close();
})();
