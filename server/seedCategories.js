import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Category from "./models/categoryModel.js";

dotenv.config();

const categories = [
  "Atta & Flour",
  "Rice",
  "Dal & Pulses",
  "Edible Oil",
  "Spices & Masala",
  "Salt & Sugar",
  "Tea & Coffee",
  "Biscuits",
  "Namkeen",
  "Noodles & Pasta",
  "Sauces & Ketchup",
  "Dry Fruits",
  "Dairy Products",
  "Bread & Bakery",
  "Snacks",
  "Chocolates & Candy",
  "Soft Drinks",
  "Juices",
  "Ice Cream",
  "Frozen Food",
  "Fruits & Vegetables",
  "Personal Care",
  "Bath & Body",
  "Hair Care",
  "Oral Care",
  "Baby Care",
  "Cleaning Supplies",
  "Detergent",
  "Kitchen Essentials",
  "Puja Items",
];

const seedCategories = async () => {
  try {
    await connectDB();

    for (const name of categories) {
      const slug = name
        .toLowerCase()
        .replace(/&/g, "")
        .replace(/\s+/g, "-");

      const exists = await Category.findOne({ slug });

      if (!exists) {
        await Category.create({
          name,
          slug,
          image: "",
          status: true,
        });

        console.log(`✅ ${name} Added`);
      } else {
        console.log(`⚠️ ${name} Already Exists`);
      }
    }

    console.log("\n🎉 All Categories Processed Successfully");
    process.exit();

  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

seedCategories();