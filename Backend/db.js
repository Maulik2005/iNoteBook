

const mongoose = require("mongoose");

const mongoURI = "mongodb://localhost:27017/notes"; 

const connectToMongo = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.log("MongoDB connection error:", error);
  }
};

module.exports = connectToMongo;
