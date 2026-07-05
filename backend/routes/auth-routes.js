import express, { Router } from "express"
import { getUserData, logIn, logout, signUp } from "../controllers/auth-controller.js"
import { upload } from "../middlewares/multer.js"
import { checkAuth } from "../middlewares/checkAuth.js"

const authRouter = express(Router())  // yaha par hum express k andar se ek particular function router ko use karna chahte hai

authRouter.post("/signup",upload.single("profileImage"),signUp) //kisi specific route k liye hi humara middleware use ho to hum use is tarike se likh kar use karenge
authRouter.post("/login",logIn)
authRouter.post("/logout",logout)
authRouter.get("/getuserdata",checkAuth,getUserData)  // isme pehle humara checkAuth middleware chalega uske bad getUserData wala function chalega


export default authRouter