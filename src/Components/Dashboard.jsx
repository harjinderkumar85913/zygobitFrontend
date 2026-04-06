import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

export default function Dashboard() {
    const nav = useNavigate()
    const[token,setToken] = useState(sessionStorage.getItem("token"))
    const logout =() =>{
        sessionStorage.removeItem("token")
        toast.success("Logout Successfully")
        nav("/")
    }

    useEffect(() =>{
       
    if (!token){
        toast.error("You need to login")
      return  nav("/")
    }
    },[])
  return (
    <div>
      <div className="container">
        <div className="row">
            <div className="col-12">
                <button className='btn btn-info' style={{marginLeft:"80%"}} onClick={logout} >Logout</button>
            </div>
        </div>
        <div className="row">
            <div className="col-6 mx-auto">
                <h1 className="text-center">Welcome to Dashboard</h1>
            </div>
        </div>
      </div>
    </div>
  )
}
