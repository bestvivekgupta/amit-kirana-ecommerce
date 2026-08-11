import jwt from "jsonwebtoken";
import User from "../models/userModel.js";


const protect = async (req,res,next)=>{


  try{


    const authHeader = req.headers.authorization;


    if(!authHeader){

      return res.status(401).json({

        success:false,

        message:"No token provided"

      });

    }



    const token = authHeader.split(" ")[1];



    if(!token){

      return res.status(401).json({

        success:false,

        message:"Invalid token"

      });

    }




    const decoded = jwt.verify(

      token,

      process.env.JWT_SECRET

    );



    const user = await User.findById(
      decoded.id
    );



    if(!user){

      return res.status(401).json({

        success:false,

        message:"User not found"

      });

    }



    req.user = user;


    next();



  }catch(error){


    res.status(401).json({

      success:false,

      message:"Unauthorized"

    });


  }


};



export default protect;