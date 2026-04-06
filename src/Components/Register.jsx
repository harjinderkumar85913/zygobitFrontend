import React, { useState } from 'react'
import apiService from '../APISERVICES/apiService'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

export default function Register() {
    const[name,setName] = useState("")
    const[email,setEmail] = useState("")
    const[password,setPassword] = useState("")
    const nav = useNavigate()
    const registerHandle = (e) =>{
        e.preventDefault()
        let data = {
            name:name,
            email:email,
            password:password
        }
        apiService.regiter(data)
        .then((res) =>{
           if(res.data.success){
             toast.success(res.data.message)
             nav("/")
           }
           else{
            toast.error(res.data.message)
           }
        })
        .catch((err) =>{
            console.log(err)
        })
    }

  return (
    <>
    <div className="container">
        <div className="row">
            <div className="col-5 mx-auto">
                <div className="row">
                    <div className="col-12 mt-5">
                        <h3 className='text-center'>Register Here</h3>
                    </div>
                    <form onSubmit={registerHandle}>
                    <div className="col-12 mt-4">
                        <label>Enter Name</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder='Enter Name' className="form-control" />
                    </div>
                     <div className="col-12 mt-3">
                         <label>Enter Email</label>
                        <input type="email"  value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Enter Email' className="form-control" />
                    </div>
                     <div className="col-12 mt-3">
                         <label>Enter Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Enter Password' className="form-control" />
                    </div>
                   
                    <div className='col-12 mt-3'>
                        <button className="btn btn-success offset-lg-4">Register</button>
                    </div>

                     </form>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}
