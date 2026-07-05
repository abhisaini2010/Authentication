import jwt from "jsonwebtoken";
const generateToken =  (id)=>{
let token =  jwt.sign({id},process.env.JWT_SECRET,  // is sign function ki madad se hum token generate kar sakte hai
    {expiresIn:"7d"})  // itne time bad humara token expire hojayega or usernko phir se login karna padega
    return token
}
export default generateToken