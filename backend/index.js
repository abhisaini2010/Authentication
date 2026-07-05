import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import dns from "dns"
import cookieParser from "cookie-parser"
import authRouter from "./routes/auth-routes.js"
import cors from "cors"
dns.setServers(["1.1.1.1","8.8.8.8"])
dotenv.config()

let app= express()
let port = process.env.PORT
app.use(express.json())
 // app.use karne se humara jo middleware banega wo huamre sare routes me use ho sakta hai magar agar hum chahte hai ki kisi specific route k liye hi humara middleware use ho to hum use dusre tarike se likh kar use karenge
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true // hume yaha par credentials ko leke isko true karna padega kyuki hum apne cookie me token de rahe hai,ye hume allow kar dega jitne bhi token, cookie hum pass kar rahe hai
}))
app.use(cookieParser())

app.use("/api",authRouter)

app.listen(port,()=>{
    connectDB()
    console.log(`Server is started at ${port}`)
})