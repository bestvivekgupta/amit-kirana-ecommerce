import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import connectDB from "./config/db.js";
import User from "./models/userModel.js";

dotenv.config();

const seedAdmin = async () => {
  try {
    // Connect Database
    await connectDB();

    // Check Existing Admin
    const admin = await User.findOne({
      email: "admin@amitkirana.com",
    });

    if (admin) {
      console.log("⚠️ Admin already exists");
      process.exit();
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash(
      "Admin@123",
      10
    );

    // Create Admin
    await User.create({
      name: "Admin",
      email: "admin@amitkirana.com",
      password: hashedPassword,
    });

    console.log("✅ Admin Created Successfully");

    process.exit();

  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

seedAdmin();