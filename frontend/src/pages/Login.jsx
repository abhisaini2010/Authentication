import React, { useContext, useState } from 'react'
import { dataContext } from '../context/user-context'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Login() {
   let {serverURL,userData,setUserData,getUserdata} = useContext(dataContext)
   let navigate = useNavigate()

let[email,setEmail]=useState(null)
let[password,setPassword]=useState(null)

const handleLogin = async (e)=>{
e.preventDefault()

try {
    let {data} = await axios.post(serverURL+"/api/login",{
        email,
        password
    },{withCredentials:true})  // iski wajah se humari cookies waera bhi parse ho jayegi bina iske error ayenge
   
    await getUserdata()
setUserData(data.user)

if(userData){
navigate("/")
    
}
} catch (error) {
    
    alert(error.response.data.message)
}

}
  return (
    <div className='w-full h-[100vh] bg-black flex justify-center items-center'>
      <div className='w-[90%] max-w-[500px] h-[500px] bg-[#141f1f] rounded-b-lg flex flex-col justify-center items-center gap-[20px]'>
        <h1 className='text-white text-[20px] font-extrabold'>Log in</h1>
    <form className='w-full flex flex-col justify-center items-center gap-[20px]' onSubmit={handleLogin}>
        
    <input type='email' placeholder='Email' value={email} onChange={(e)=>setEmail(e.target.value)}  className='bg-white w-[80%] h-[50px] outline-none border-none rounded-lg px-[10px] py-[5px]'></input>
    <input type='password' placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)} className='bg-white w-[80%] h-[50px] outline-none border-none rounded-lg px-[10px] py-[5px]'></input>
    <button className="bg-[#4cdff5] rounded-[15px]  p-2.5 cursor-pointer ">Log In</button>
    </form>
    <p className="text-white cursor-pointer " onClick={()=>navigate("/signup")}>Create new account <span className="text-blue-500 ">signUp</span></p>

      </div>
    </div>
  )
}
export default Login
