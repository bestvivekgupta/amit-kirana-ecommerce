import User from "../models/userModel.js";
import jwt from "jsonwebtoken";


// =======================
// Admin Login
// =======================

export const loginAdmin = async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;


    if (!email || !password) {

      return res.status(400).json({

        success: false,
        message: "Email and Password are required"

      });

    }


    const user = await User.findOne({
      email
    });


    if (!user) {

      return res.status(401).json({

        success: false,
        message: "Invalid Email"

      });

    }

console.log("FRONT PASSWORD:", password);
console.log("DB PASSWORD:", user.password);
    if (password !== user.password) {

      return res.status(401).json({

        success: false,
        message: "Invalid Password"

      });

    }



    const token = jwt.sign(

      {
        id: user._id
      },

      process.env.JWT_SECRET,

      {
        expiresIn: "7d"
      }

    );



    res.json({

      success: true,

      token,

      user: {

        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role

      }

    });



  } catch (error) {

    res.status(500).json({

      success: false,
      message: error.message

    });

  }

};





// =======================
// Customer Mobile Login
// =======================

export const loginCustomer = async (req, res) => {

  try {

    const {
      mobile
    } = req.body;


    if (!mobile) {

      return res.status(400).json({

        success: false,
        message: "Mobile number is required"

      });

    }



    let user = await User.findOne({
      mobile
    });



    if (!user) {

      return res.status(404).json({

        success: false,

        newUser: true,

        message: "New customer"

      });

    }


    const token = jwt.sign(

      {
        id: user._id
      },

      process.env.JWT_SECRET,

      {
        expiresIn: "30d"
      }

    );



    res.status(200).json({

      success: true,

      message: "Login successful",

      token,


      user: {

        id: user._id,
        name: user.name,
        mobile: user.mobile,
        role: user.role

      }


    });



  } catch (error) {


    res.status(500).json({

      success: false,
      message: error.message

    });


  }

};

// =======================
// Customer Register
// =======================

export const registerCustomer = async(req,res)=>{

  try{


    const {
      name,
      mobile,
      address,
      city,
      state,
      pincode
    } = req.body;



    if(!name || !mobile){

      return res.status(400).json({

        success:false,

        message:"Name and mobile are required"

      });

    }



    const existUser = await User.findOne({
      mobile
    });



    if(existUser){

      return res.status(400).json({

        success:false,

        message:"Mobile already registered"

      });

    }



    const user = await User.create({

      name,

      mobile,

      address,

      city,

      state,

      pincode,

      role:"customer"

    });



    const token = jwt.sign(

      {
        id:user._id
      },

      process.env.JWT_SECRET,

      {
        expiresIn:"30d"
      }

    );



    res.status(201).json({

      success:true,

      message:"Account created",

      token,


      user:{

        id:user._id,

        name:user.name,

        mobile:user.mobile,

        role:user.role

      }


    });



  }catch(error){


    res.status(500).json({

      success:false,

      message:error.message

    });


  }

};