import React, { useContext, useRef, useState } from "react"
import dp from "../assets/db.svg"
import { dataContext } from "../context/user-context"
import axios from "axios"
import { useNavigate } from "react-router-dom"
const SignUp = () => {
    let {serverURL,userData,setUserData,getUserdata} = useContext(dataContext)
    let navigate = useNavigate()  // iski madad se hum jis bhi route pe jana chahte hai ja sakte hai

let[firstname,setFirstname]=useState(null)
let[lastname,setLastname]=useState(null)
let[username,setUsername]=useState(null)
let[email,setEmail]=useState(null)
let[password,setPassword]=useState(null)
let file=useRef(null)

const handleSignUP = async (e)=>{
e.preventDefault()   // ye karne se hum jab sign up par click karenge to humara page refresh nahi hoga
try {
    let formdata = new FormData()
    formdata.append("firstName",firstname)
    formdata.append("lastName",lastname)
    formdata.append("userName",username)
    formdata.append("email",email)
    formdata.append("password",password)
    if(backendImage){
        formdata.append("profileImage",backendImage)
    }
    
    let {data} = await axios.post(serverURL+"/api/signup",formdata  // formadata is like a object here which contain all these infomation we send this info. in this way because we want to send our image also
        ,{withCredentials:true,headers:{"Content-Type":"multipart/form-data"}})  // is withcredentials ki wajah se humari cookies wagera bhi parse ho jayegi bina iske error ayenge
// hume yaha par headers me likh ke batana padega ki hum jo data behj rahe hai vo humara formdata hai to phir humara backend use formdata ki tarah handle karega
await getUserdata()
setUserData(data.user)
navigate("/")
    


} catch (error) {
    console.log(error)
}
}
let [frontendImage,setFrontendImage] = useState(dp)
let [backendImage,setBackendImage] = useState(null)
function handleImage(e){
let file = e.target.files[0] // ye humari image ka jo objet hai use pass kar raha hai jisme image ki sari details hai
setBackendImage(file)
console.log(e)
let image = URL.createObjectURL(file) // ye ek temporary URL create karega jo humri photo pe point kara raha hoga taki hum use apni screen par dekh sake
setFrontendImage(image)
}
  return (
    <div className='w-full h-[100vh] bg-black flex justify-center items-center'>
      <div className='w-[90%] max-w-[500px] h-[570px] bg-[#141f1f] rounded-b-lg flex flex-col justify-center items-center gap-[20px]'>
        <h1 className='text-white text-[20px] font-extrabold'>Sign Up</h1>
    <form className='w-full flex flex-col justify-center items-center gap-[20px]' onSubmit={handleSignUP}>
        <input type="file" hidden ref={file} onChange={handleImage} />
        <div className='w-[100px] h-[100px] rounded-full bg-white overflow-hidden relative border-2 border-white'>
     <img src={frontendImage} className="w-[100%] h-[100%] "></img>
     <div className="absolute w-[100%] h-[100%] bg-black top-0  opacity-0 cursor-pointer hover:opacity-50 flex justify-center items-center text-white font-extrabold text-[30px]" onClick={()=>{file.current.click()}}>+</div>
        </div>
    <div className='w-[80%] h-[50px] flex justify-center items-center gap-[10px]'>
        <input type='text' placeholder='First Name' value={firstname} onChange={(e)=>setFirstname(e.target.value)}  className='bg-white w-[50%] h-[100%] outline-none border-none rounded-lg px-[10px] py-[5px]'></input>
        <input type='text' placeholder='Last Name' value={lastname} onChange={(e)=>setLastname(e.target.value)}  className='bg-white w-[50%] h-[100%] outline-none border-none rounded-lg px-[10px] py-[5px]'></input>
    </div>
        <input type='text' placeholder='Username' value={username} onChange={(e)=>setUsername(e.target.value)} className='bg-white w-[80%] h-[50px] outline-none border-none rounded-lg px-[10px] py-[5px]'></input>
        <input type='email' placeholder='Email' value={email} onChange={(e)=>setEmail(e.target.value)}  className='bg-white w-[80%] h-[50px] outline-none border-none rounded-lg px-[10px] py-[5px]'></input>
        <input type='password' placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)} className='bg-white w-[80%] h-[50px] outline-none border-none rounded-lg px-[10px] py-[5px]'></input>
    <button className="bg-[#4cdff5] rounded-[15px]  p-2.5 cursor-pointer ">Sign Up</button>
    <p className="text-white cursor-pointer " onClick={()=>navigate("/login")}>Already have an account ? <span className="text-blue-500 ">Login</span></p>
    </form>
      </div>
    </div>
  )
}

export default SignUp
