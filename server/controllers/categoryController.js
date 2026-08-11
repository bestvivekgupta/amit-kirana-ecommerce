import Category from "../models/categoryModel.js";
import cloudinary from "../config/cloudinary.js";


// ===============================
// Create Category
// ===============================
export const createCategory = async (req, res) => {

  try {


    const { name, slug } = req.body;



    // Validation

    if (!name || !slug) {

      return res.status(400).json({

        success: false,

        message: "Name and Slug are required",

      });

    }



    // Check Existing Category

    const exists = await Category.findOne({
      slug
    });


    if (exists) {

      return res.status(400).json({

        success: false,

        message: "Category already exists",

      });

    }




    // ===============================
    // Upload Image
    // ===============================

    let imageUrl = "";


    if (req.file) {


      const result = await cloudinary.uploader.upload(

        req.file.path,

        {
          folder: "amit-kirana/categories"
        }

      );


      imageUrl = result.secure_url;


    }




    // Create Category

    const category = await Category.create({

      name,

      slug,

      image: imageUrl,

    });



    return res.status(201).json({

      success: true,

      message: "Category created successfully",

      data: category,

    });



  } catch (error) {


    return res.status(500).json({

      success: false,

      message: error.message,

    });


  }

};





// ===============================
// Get All Categories
// ===============================

export const getCategories = async (req, res) => {


  try {


    const categories = await Category.find()
      .sort({
        name: 1
      });



    return res.status(200).json({

      success: true,

      count: categories.length,

      data: categories,

    });



  } catch (error) {


    return res.status(500).json({

      success: false,

      message: error.message,

    });


  }


};







// ===============================
// Get Category By ID
// ===============================

export const getCategoryById = async (req, res) => {


  try {


    const category = await Category.findById(
      req.params.id
    );



    if (!category) {

      return res.status(404).json({

        success: false,

        message: "Category not found",

      });

    }



    return res.status(200).json({

      success: true,

      data: category,

    });



  } catch (error) {


    return res.status(500).json({

      success: false,

      message: error.message,

    });


  }


};







// ===============================
// Update Category
// ===============================

export const updateCategory = async (req, res) => {


  try {


    const {
      name,
      slug,
      status
    } = req.body;




    let imageUrl;



    if (req.file) {


      const result = await cloudinary.uploader.upload(

        req.file.path,

        {
          folder: "amit-kirana/categories"
        }

      );


      imageUrl = result.secure_url;


    }




    const updateData = {


      name,

      slug,

      status,


    };



    if (imageUrl) {

      updateData.image = imageUrl;

    }




    const category = await Category.findByIdAndUpdate(

      req.params.id,

      updateData,

      {
        new: true
      }

    );




    if (!category) {


      return res.status(404).json({

        success: false,

        message: "Category not found",

      });


    }




    return res.status(200).json({

      success: true,

      message: "Category updated successfully",

      data: category,

    });



  } catch (error) {


    return res.status(500).json({

      success: false,

      message: error.message,

    });


  }


};







// ===============================
// Delete Category
// ===============================

export const deleteCategory = async (req, res) => {


  try {


    const category = await Category.findByIdAndDelete(
      req.params.id
    );



    if (!category) {


      return res.status(404).json({

        success: false,

        message: "Category not found",

      });


    }



    res.json({

      success: true,

      message: "Category deleted successfully",

    });



  } catch (error) {


    res.status(500).json({

      success: false,

      message: error.message,

    });


  }


};