import multer from "multer"

let storage = multer.diskStorage({
    destination:(req,file,cb)=>{ // cb is a function or callback
        cb(null,"\public")  // isme humne humari destination likh di hai jahapar hum apni file/image ko store kkarana chahte hai
    },
    filename:(req,file,cb)=>{
        console.log(file)
        cb(null,file.originalname)
    }
})
export const upload = multer({storage})  // here this is a middleware