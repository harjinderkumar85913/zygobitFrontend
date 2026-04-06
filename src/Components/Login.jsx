import React, { useState } from 'react'
import apiService from '../APISERVICES/apiService'
import { toast } from 'react-toastify'
import { Link, useNavigate } from 'react-router-dom'

export default function Login() {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const nav = useNavigate()
    const loginHandle = (e) => {
        e.preventDefault()
        let data = {
            email: email,
            password: password
        }
        apiService.login(data)
            .then((res) => {
                






                sessionStorage.setItem("token", res.data.token)
                console.log(sessionStorage.getItem("token"))
                toast.success(res.data.message)
               
                if(res.data.success==true){
                    nav("/dashboard")
                }
            })

            .catch((err) => {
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
                                <h3 className='text-center'>Login</h3>
                            </div>
                            <form onSubmit={loginHandle}>

                                <div className="col-12 mt-3">
                                    <label>Enter Email</label>
                                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Enter Email' className="form-control" />
                                </div>
                                <div className="col-12 mt-3">
                                    <label>Enter Password</label>
                                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Enter Password' className="form-control" />
                                </div>

                                <div className='col-12 mt-3'>
                                    <button className="btn btn-success offset-lg-5">Login</button>
                                </div>
                                <p className='text-center mt-2'>Don't have an account?<Link to={"/register"}>Register</Link></p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
