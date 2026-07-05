import jwt from "jsonwebtoken"

export const checkAuth = (req,res,next)=>{     // here we are making a middleware,which will check the token which is stored in cookie if it is expired or not,and the token was built by which user because we did login earlier so there must be a token which will have all the info. 
try {
    let token = req.cookies.token
    if(!token){
        return res.status(401).json({message:"User is not authenticated"})
    }
   let decode = jwt.verify(token,process.env.JWT_SECRET)  // here we have all the info. of that user,and through this we will get our user id
    req.userId = decode.id
    next()
} catch (error) {
    return res.status(500).json({message:"Internal server error"})
}
}  