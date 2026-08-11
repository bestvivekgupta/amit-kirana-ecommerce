import mongoose from "mongoose";


const userSchema = new mongoose.Schema(
{
  name:{
    type:String,
    required:true
  },


  mobile:{
    type:String,
    required:true,
    unique:true
  },

password:{
  type:String,
  default:""
},

  address:{
    type:String,
    default:""
  },


  city:{
    type:String,
    default:""
  },


  state:{
    type:String,
    default:""
  },


  pincode:{
    type:String,
    default:""
  },


  role:{
    type:String,
    default:"customer"
  }

},
{
  timestamps:true
}

);


const User = mongoose.model(
  "User",
  userSchema
);


export default User;