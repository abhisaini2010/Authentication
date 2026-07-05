import React from 'react'
import { useContext } from 'react'
import { dataContext } from '../context/user-context'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Home() {
    let {userData,setUserData,getUserdata,loading,serverURL} = useContext(dataContext)
    let navigate = useNavigate()
    
    if(loading){
        return <div>Loading...</div>
    }
    
    if(!userData){
        navigate("/login")
        return null
    }
    
const handleLogOut = async()=>{
    try {
      let data = await axios.post(serverURL+"/api/logout",{},{withCredentials:true})
      setUserData(null)
    } catch (error) {
        console.log(error)
    }
}

  return (
    <div className='w-full h-screen bg-[#92e957] flex flex-col justify-center items-center gap-3'>
        <div className='w-[100px] h-[100px] rounded-full bg-white overflow-hidden relative border-2 border-white'>
     <img src={userData.profileImage} className="w-[100%] h-[100%] "></img>
     
        </div>
     <p>Hey, <span className='text-red-400 font-extrabold text-[30px]'> {userData.firstName}</span> Welcome to my homepage </p>
     <button onClick = {handleLogOut} className="bg-[#4cdff5] rounded-[15px] text-white font-bold  p-2.5 cursor-pointer flex justify-center items-center">Log Out</button>
    </div>
  )
}

export default Home
