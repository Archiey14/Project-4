import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";

const Login = () => {
const navigate = useNavigate();

  const [info, setInfo] = useState({
    username: "",
    password: "",
    role: ""
  })

  const handleChange = (e) => {
    const { name, value } = e.target;

    setInfo((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("role",info.role);
    if (info.role === "admin") {
    navigate("/profile");
  } else {
    navigate("/about");
  }
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        
        <input 
          type='text' 
          name="username" 
          placeholder='Enter your name' 
          value={info.username} 
          onChange={handleChange} 
          required
        /><br/><br/>

        <input 
          type='password' 
          name="password" 
          placeholder='Enter your password' 
          value={info.password} 
          onChange={handleChange} 
          required
        /><br/><br/>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <p>Admin</p>
          <input type='radio' name="role" value="admin" onChange={handleChange} />

          <p>User</p>
          <input type='radio' name="role" value="user" onChange={handleChange} />

          
        </div>

        <button>login</button>

        
      </form>
    </div>
  )
}

export default Login