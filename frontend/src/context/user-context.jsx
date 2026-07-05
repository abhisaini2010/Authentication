import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import axios from "axios"
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export const dataContext= createContext()

const Usercontext = ({children}) => {

  let navigate = useNavigate()
let [userData,setUserData] = useState(null)
let [loading,setLoading] = useState(true)
const serverURL = "http://localhost:8000"

const getUserdata = async ()=>{
  setLoading(true)
  try {
    let {data} = await axios.get(serverURL + "/api/getuserdata",{withCredentials:true})  // withcrdentials : true means we are asking cookies too if there are any
    setUserData(data)
  } catch (error) {
    console.log(error)
    setUserData(null)
  } finally {
    setLoading(false)
  }
}
    const value={
        serverURL,userData,setUserData,getUserdata,loading
    }

    useEffect(()=>{
    getUserdata()
    },[])

  return (
    <div>
        <dataContext.Provider value={value}>
      {children}
      </dataContext.Provider>
    </div>
  )
}

export default Usercontext
