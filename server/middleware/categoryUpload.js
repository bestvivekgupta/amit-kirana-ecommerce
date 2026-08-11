import dotenv from "dotenv";
dotenv.config();

import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";


const storage = new CloudinaryStorage({

  cloudinary,

  params: {

    folder: "amit-kirana/categories",

    allowed_formats:[
      "jpg",
      "jpeg",
      "png",
      "webp"
    ],

  },

});


const categoryUpload = multer({
  storage,
});


export default categoryUpload;