import {v2 as cloudinary} from "cloudinary"  // v2 humara cloudinary k andar hoga kuch jiska nam hummne cloudinary rakh diya
import fs from "fs"
import dotenv from "dotenv"
dotenv.config()
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
        api_key: process.env.CLOUDINARY_API_KEY , 
        api_secret: process.env.CLOUDINARY_API_SECRET
})

 const uploadOnCloudinary = async (filepath)=>{  // ye filepath humara url hai image ka
    try {
        if(!filepath){
            return null;
        }
        let result = await cloudinary.uploader.upload(filepath)
        console.log(result)
        fs.unlinkSync(filepath)  // isse hum simple sa kam kar rahe hai jo ki hai apni fie ko delete kar rahe hai public folder se jo ayi hai
        return (await result).secure_url
        
    } catch (error) {
         fs.unlinkSync(filepath)
         console.log(error)
    }
 }
 export default uploadOnCloudinary