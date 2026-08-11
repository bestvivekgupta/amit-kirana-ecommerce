import dotenv from "dotenv";
dotenv.config();

import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";



const storage = new CloudinaryStorage({

  cloudinary,

  params: {
    folder: "amit-kirana/products",
    allowed_formats: ["jpg","jpeg","png","webp"],
  },

});


const upload = multer({
  storage,
});


export default upload;