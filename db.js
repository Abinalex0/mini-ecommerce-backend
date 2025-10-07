const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/Ecommercee");
    console.log("connected to MongoDB");
  } catch (err) {
    console.log("could not connect", err);
  }
}
connectDB();

module.exports = connectDB;
