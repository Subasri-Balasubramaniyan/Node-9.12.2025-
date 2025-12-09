Folder Structure
phase5/
│
├── models/
│   ├── User.js
│   ├── Lesson.js
│   └── Course.js
│
├── scripts/
│   ├── createIndexes.js
│   ├── dropIndexes.js
│   └── seedUsers.js
│
├── app.js                # Performance test script
└── README.md

📌 1. Install Dependencies
npm install mongoose

📌 2. Start MongoDB Server

If using local MongoDB:

mongod

📌 3. Create Indexes

Creates:

Unique index on email

Compound index on role + email

Text index on title + description

Run:

node scripts/createIndexes.js


Output:

Indexes created successfully

📌 4. Seed Test Data

Generate 1000+ dummy users to measure performance:

node scripts/seedUsers.js


Output:

1000 users inserted

📌 5. Run Performance Tests
node app.js


Example Output:

MongoDB Connected
EmailQuery: 19ms
RoleEmailQuery: 5ms
TextSearch: 2ms
Courses Found: 0
MongoDB Disconnected

📌 6. Drop Indexes

To test "slow query without indexes":

node scripts/dropIndexes.js


Output:

Dropped email index


Now rerun:

node app.js


You will see the query slow down significantly (because MongoDB will now do a collection scan).

📘 Models Overview
User Model (models/User.js)
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  role: String
});


Indexes applied via script:

User.collection.createIndex({ email: 1 }, { unique: true });
User.collection.createIndex({ role: 1, email: 1 });

Course Model (models/Course.js)
courseSchema.index({ title: "text", description: "text" });


This enables:

await Course.find({ $text: { $search: "node programming" } });

Lesson Model (Referenced Example)
lessons: [{ type: mongoose.Schema.Types.ObjectId, ref: "Lesson" }]


Used to compare referenced vs embedded performance.

📌 7. Performance Test Logic (app.js)

Measures 3 things:

✅ 1. Email Lookup
await User.find({ email: "user500@gmail.com" });

✅ 2. Compound Index Lookup
await User.find({ role: "student", email: "user500@gmail.com" });

✅ 3. Text Search
await Course.find({ $text: { $search: "node" } });


Each query is wrapped with:

console.time();
console.timeEnd();


This prints the actual time taken.

📌 8. Using explain() to Verify Index Usage

Example:

Check if Email Query Uses Index
await User.find({ email: "user500@gmail.com" }).explain("executionStats");


Look for:

IXSCAN  → Index Scan (GOOD)
COLLSCAN → Collection Scan (SLOW)

📌 9. Check All Indexes

In Mongo Shell or Compass:

db.users.getIndexes();
db.courses.getIndexes();

📌 10. Summary — What You Learn in Phase 5

✔ What indexes are
✔ Why they improve performance
✔ How unique, compound, and text indexes work
✔ How to measure query performance
✔ How to verify index usage with explain()
✔ How removing an index slows down queries
✔ When embedded vs referenced documents affect performance
✔ How MongoDB query optimizer chooses indexes
