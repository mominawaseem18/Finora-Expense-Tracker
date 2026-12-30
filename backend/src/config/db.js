const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    console.log("Database Connected Successfully");
  } catch (error) {
    console.log("Database Error:", error.message);
    throw error;
  }
};

module.exports = connectDB;
