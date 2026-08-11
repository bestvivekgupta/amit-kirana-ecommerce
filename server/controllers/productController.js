import Product from "../models/productModel.js";
import Category from "../models/categoryModel.js";

import cloudinary from "../config/cloudinary.js";


// ==============================
// Create Product
// ==============================

export const createProduct = async (req, res) => {

  try {


 console.log("FILES =====>", req.files);
 console.log("BODY =====>", req.body);

    const {
      name,
      slug,
      brand,
      category,
      description,
      weight,
      unit,
      price,
      mrp,
      discount,
      stock,
      sku,
      featured,
      isTrending,
      isBestSeller,
      status,
    } = req.body;


    const imageUrls = req.files
      ? req.files.map((file) => file.path)
      : [];


    const categoryExists =
      await Category.findById(category);


    if (!categoryExists) {

      return res.status(404).json({
        success:false,
        message:"Category not found"
      });

    }



    const slugExists =
      await Product.findOne({slug});


    if(slugExists){

      return res.status(400).json({
        success:false,
        message:"Slug already exists"
      });

    }



    const product = await Product.create({

      name,
      slug,
      brand,
      category,

      images:imageUrls,

      description,
      weight,
      unit,

      price,
      mrp,
      discount,

      stock,
      sku,

      featured,
      isTrending,
      isBestSeller,

      status

    });



    res.status(201).json({

      success:true,
      message:"Product created successfully",
      data:product

    });



  } catch(error){

    res.status(500).json({

      success:false,
      message:error.message

    });

  }

};




// ==============================
// Get All Products
// ==============================

export const getProducts = async(req,res)=>{

 try{


  const products =
    await Product.find()
    .populate("category","name slug")
    .sort({createdAt:-1});



  res.status(200).json({

    success:true,
    count:products.length,
    data:products

  });


 }catch(error){

  res.status(500).json({

    success:false,
    message:error.message

  });

 }

};




// ==============================
// Get Single Product
// ==============================

export const getProductById = async(req,res)=>{

 try{


  const product =
    await Product.findById(req.params.id)
    .populate("category","name slug");


  if(!product){

    return res.status(404).json({

      success:false,
      message:"Product not found"

    });

  }


  res.status(200).json({

    success:true,
    data:product

  });



 }catch(error){

  res.status(500).json({

    success:false,
    message:error.message

  });

 }

};




// ==============================
// Update Product
// ==============================

// ==============================
// Update Product
// ==============================
export const updateProduct = async (req, res) => {

  try {

     

    const product = await Product.findById(req.params.id);


    if (!product) {

      return res.status(404).json({

        success: false,
        message: "Product not found"

      });

    }


    let imageUrls = product.images;


    // New Images Upload
    if (req.files && req.files.length > 0) {

      imageUrls = req.files.map(
        (file) => file.path
      );

    }



    const updatedProduct = await Product.findByIdAndUpdate(

      req.params.id,

      {

        name: req.body.name,
        slug: req.body.slug,
        brand: req.body.brand,
        category: req.body.category,

        description: req.body.description,

        weight: req.body.weight,
        unit: req.body.unit,

        price: req.body.price,
        mrp: req.body.mrp,
        discount: req.body.discount,

        stock: req.body.stock,
        sku: req.body.sku,


        featured:
          req.body.featured === "true",


        isTrending:
          req.body.isTrending === "true",


        images: imageUrls,

        status: req.body.status

      },

      {
        new: true
      }

    );



    return res.status(200).json({

      success: true,

      message: "Product updated successfully",

      data: updatedProduct

    });



  } catch (error) {


    console.log(error);


    return res.status(500).json({

      success: false,

      message: error.message

    });


  }

};



// ==============================
// Delete Product
// ==============================
export const deleteProduct = async (req, res) => {

  try {

    const product = await Product.findById(req.params.id);


    if (!product) {
      return res.status(404).json({
        success:false,
        message:"Product not found"
      });
    }


    // Delete Cloudinary Images
    if(product.images && product.images.length > 0){

      for(let image of product.images){

        const publicId = image
          .split("/upload/")[1]
          .replace(/^v\d+\//, "")
          .replace(/\.[^/.]+$/, "");


        await cloudinary.uploader.destroy(publicId);

      }

    }


    // Delete MongoDB Product
    await Product.findByIdAndDelete(req.params.id);



    res.status(200).json({
      success:true,
      message:"Product deleted successfully"
    });


  } catch(error){

    res.status(500).json({
      success:false,
      message:error.message
    });

  }

};

// ==============================
// Featured Products
// ==============================

export const getFeaturedProducts = async(req,res)=>{

 try{


  const products =
    await Product.find({

      featured:true,
      status:"Active"

    })
    .populate("category","name slug");



  res.status(200).json({

    success:true,
    data:products

  });



 }catch(error){

  res.status(500).json({

    success:false,
    message:error.message

  });

 }

};




// ==============================
// Products By Category
// ==============================

export const getProductsByCategory = async(req,res)=>{

 try{


  const category =
    await Category.findOne({

      slug:req.params.slug

    });



  if(!category){

    return res.status(404).json({

      success:false,
      message:"Category not found"

    });

  }



  const products =
    await Product.find({

      category:category._id

    })
    .populate("category","name slug");



  res.status(200).json({

    success:true,
    count:products.length,
    data:products

  });



 }catch(error){

  res.status(500).json({

    success:false,
    message:error.message

  });

 }

};