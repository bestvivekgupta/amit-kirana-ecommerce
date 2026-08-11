import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/userModel.js";

dotenv.config();

const seedAdmin = async () => {
  try {
    await connectDB();

    const admin = await User.findOne({
      email: "admin@amitkirana.com",
    });

    if (admin) {
      console.log("⚠️ Admin already exists");
      process.exit();
    }

    await User.create({
      name: "Admin",
      email: "admin@amitkirana.com",
      password: "Admin@123",
    });

    console.log("✅ Admin Created Successfully");

    process.exit();
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

seedAdmin();