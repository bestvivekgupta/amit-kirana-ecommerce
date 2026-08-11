import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Category from "./models/categoryModel.js";
import Product from "./models/productModel.js";

dotenv.config();

const seedProducts = async () => {
  try {
    await connectDB();

    // Get Categories
    const dairy = await Category.findOne({ slug: "dairy-products" });
    const atta = await Category.findOne({ slug: "atta-flour" });
    const rice = await Category.findOne({ slug: "rice" });
    const biscuits = await Category.findOne({ slug: "biscuits" });

    if (!dairy || !atta || !rice || !biscuits) {
      console.log("❌ Required categories not found.");
      process.exit(1);
    }

    const products = [
      {
        name: "Amul Gold Milk 500ml",
        slug: "amul-gold-milk-500ml",
        brand: "Amul",
        category: dairy._id,
        images: [],
        description: "Fresh toned milk",
        weight: "500",
        unit: "ml",
        price: 34,
        mrp: 36,
        discount: 6,
        stock: 100,
        sku: "AMUL001",
        featured: true,
        isTrending: true,
        status: "Active",
      },
      {
        name: "Amul Butter 500gm",
        slug: "amul-butter-500gm",
        brand: "Amul",
        category: dairy._id,
        images: [],
        description: "Salted Butter",
        weight: "500",
        unit: "gm",
        price: 289,
        mrp: 305,
        discount: 5,
        stock: 50,
        sku: "AMUL002",
        featured: true,
        isTrending: true,
        status: "Active",
      },
      {
        name: "Aashirvaad Atta 5kg",
        slug: "aashirvaad-atta-5kg",
        brand: "Aashirvaad",
        category: atta._id,
        images: [],
        description: "Whole Wheat Flour",
        weight: "5",
        unit: "kg",
        price: 309,
        mrp: 325,
        discount: 5,
        stock: 80,
        sku: "ATTA001",
        featured: true,
        isTrending: false,
        status: "Active",
      },
      {
        name: "India Gate Basmati Rice 5kg",
        slug: "india-gate-basmati-rice-5kg",
        brand: "India Gate",
        category: rice._id,
        images: [],
        description: "Premium Basmati Rice",
        weight: "5",
        unit: "kg",
        price: 649,
        mrp: 699,
        discount: 7,
        stock: 60,
        sku: "RICE001",
        featured: true,
        isTrending: true,
        status: "Active",
      },
      {
        name: "Britannia Good Day Cashew",
        slug: "britannia-good-day-cashew",
        brand: "Britannia",
        category: biscuits._id,
        images: [],
        description: "Crunchy Cashew Biscuits",
        weight: "200",
        unit: "gm",
        price: 40,
        mrp: 45,
        discount: 11,
        stock: 150,
        sku: "BISC001",
        featured: false,
        isTrending: true,
        status: "Active",
      },
    ];

    for (const item of products) {
      const exists = await Product.findOne({
        slug: item.slug,
      });

      if (exists) {
        console.log(`⚠️ ${item.name} Already Exists`);
        continue;
      }

      await Product.create(item);

      console.log(`✅ ${item.name} Added`);
    }

    console.log("\n🎉 Products Seed Completed Successfully");
    process.exit();

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedProducts();