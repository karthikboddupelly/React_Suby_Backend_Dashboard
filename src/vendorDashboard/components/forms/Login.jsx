import React, { useState } from 'react'
import { API_URL } from '../../data/apiPath';

const Login = ({showWelcomeHandler}) => {

  const [email , setEmail] = useState("");
  const [password , setPassword] = useState("");
  const [error , setError] = useState("");
  const [loading , setLoading] = useState(true);

  const loginHandler = async(e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}vendor/login`,{
        method : 'POST',
        headers : {
          'Content-Type' : 'application/json'
        },
        body : JSON.stringify({email , password}),
      })

      const data = await response.json();
      if(response.ok){
        alert("Vendor Login Successfully");
        localStorage.setItem("loginToken" , data.token)
        console.log(data);
        setEmail("");
        setPassword("");
        showWelcomeHandler();
      }

      const vendorId = data.vendorId;
      const vendorResponse = await fetch(`${API_URL}Vendor/single-vendor/${vendorId}`);
      const vendorData = await vendorResponse.json();

      if(vendorResponse.ok){
        const vendorFirmId = vendorData.vendorFirmId;
        const vendorFirmName = vendorData.vendor.firm[0].firmname;
        localStorage.setItem('firmId' , vendorFirmId);
        localStorage.setItem('firmName', vendorFirmName);
        window.location.reload()
      }

    } catch (error) {
      console.error("Login Failed" , error);
       alert("Login Failed")
    }
  }

  return (
    <div className='loginSection'>
        <form className="authForm" onSubmit={loginHandler}>
            <h2>Vendor Login</h2>
            <label>Email</label>
            <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder='Enter your Email' /><br />
            <label>Password</label>
            <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder='Enter your password' />
            <div className="btnSubmit">
                <button type='submit'>Submit</button>
            </div>
        </form>
        
    </div>
  )
}

export default Login
