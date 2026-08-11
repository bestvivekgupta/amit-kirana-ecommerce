// ==========================
// Update Customer Profile
// ==========================
import User from "../models/userModel.js";

export const updateProfile = async(req,res)=>{

  try{


    const {
      name,
      address,
      city,
      state,
      pincode
    } = req.body;



    const user = await User.findByIdAndUpdate(

      req.user.id,

      {
        name,
        address,
        city,
        state,
        pincode
      },

      {
        new:true
      }

    );



    res.status(200).json({

      success:true,

      message:"Profile updated",

      user

    });



  }catch(error){


    res.status(500).json({

      success:false,

      message:error.message

    });


  }

};

// ==========================
// Get Customer Profile
// ==========================

export const getProfile = async(req,res)=>{

  try{


    const user = await User.findById(
      req.user.id
    );


    res.status(200).json({

      success:true,

      user

    });


  }catch(error){


    res.status(500).json({

      success:false,

      message:error.message

    });


  }

};

// ==========================
// Get All Customers (Admin)
// ==========================

export const getCustomers = async(req,res)=>{

try{

const customers = await User.find({
    role:"customer"
})
.sort({
    createdAt:-1
});


res.status(200).json({

    success:true,

    count:customers.length,

    data:customers

});


}catch(error){


res.status(500).json({

    success:false,

    message:error.message

});


}

};