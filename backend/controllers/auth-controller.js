import uploadOnCloudinary from "../config/cloudinary.js"
import generateToken from "../config/token.js"
import User from "../model/user-model.js"
import bcrypt from "bcryptjs"

export const signUp = async (req,res) =>{
    try {
        const {firstName,lastName,email,password,userName} = req.body

    if(!firstName|| !lastName || !email|| !password|| !userName){
        return res.status(400).json({message : "Please send all details"})
    }

    let profileImage;
    if(req.file){
       profileImage = await uploadOnCloudinary(req.file.path)  // yeh function call hone k bad hume ek URL bhejega 
    }

        let existUser = await User.findOne({email:email})

        if(existUser){
            return res.status(400).json({message:"User already exists"})
        }
        
        const hassedPassword = await bcrypt.hash(password,10)  // here 10 characters will be added in our existing password by bcryptjs
        const user = await User.create({
            firstName:firstName,
            lastName:lastName,
            email:email,
            password:hassedPassword,
            userName:userName,
            profileImage:profileImage
        })

    let token;
    try {
       token= generateToken(user._id)  // cookie k andar token nam ki ek key k andar humara ye token a chuka hai
    
    } catch (error) {
        console.log(error)
    } 
    res.cookie("token",token,{
        httpOnly:true,  // httpOnly true karne se humara javascript ka access prevent ho jata hai or koi bhi inspect karke humare token ko nahi dekh paega 
        secure: process.env.NODE_ENVIRONMENT == "production", // iska matlab hai agar humara NODE_ENVIRONMENT ki value production hogi to secure true hojayega varn false rahega
        sameSite: "strict",
        maxAge:7*24*60*60*1000  // yeh maxAge humara expirIn hai jaise token me kiya tha yaha par isko batana padta hai ki kitne time me ye cookie expire hogi vo bhi (milliseconds) me 
    })  

        return res.status(201).json({user : {
            firstName:firstName,
            lastName:lastName,
            email:email,
            userName:userName,
            profileImage:profileImage
        }})
    } 
    catch (error) {
        return res.status(500).json({error})
    }
}

export const logIn = async (req,res)=>{
       try {
        const {email,password} = req.body
        let existUser = await User.findOne({email})

        if(!existUser){
            return res.status(400).json({message:"user does not exist"})
        }
        let match = await bcrypt.compare(password,existUser.password) // It will compare both the password 

        if(!match){
            return res.status(400).json({message:"Incorrect Password"})
        }

    let token;
    try {
       token= generateToken(existUser._id)  // cookie k andar token nam ki ek key k andar humara ye token a chuka hai
    
    } catch (error) {
        console.log(error)
    }         

    res.cookie("token",token,{
        httpOnly:true,  
        secure: process.env.NODE_ENVIRONMENT == "production", 
        sameSite: "strict",
        maxAge:7*24*60*60*1000  
    })  

    return res.status(200).json({user : {
            firstName:existUser.firstName,
            lastName:existUser.lastName,
            email:existUser.email,
            userName:existUser.userName,
            profileImage:existUser.profileImage
        }})

       } catch (error) {
    
       } 
}

export const logout = async (req,res)=>{
    try {
        res.clearCookie("token")
      return   res.status(200).json({message:"logout succesfull"})
    } catch (error) {
        return res.status(500).json({error})
        
    }
}

export const getUserData = async (req,res)=>{
    try {
        let userId = req.userId
        if(!userId){
            return res.status(400).json({message:"User id not found"})
        }
        let user = await User.findById(userId)
        if(!user){
            return res.status(400).json({message:"User not found"})
        }
        return res.status(200).json(user)
    } catch (error) {
        res.status(500).json({message:error})
    }
}