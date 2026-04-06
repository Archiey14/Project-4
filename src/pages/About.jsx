import React from 'react'

const About = () => {
  return (
    <div>Welcome user

      
        <button onClick={() => {
  localStorage.removeItem("role");
  navigate("/");
}}>
  Logout
</button>
    </div>
  )
}

export default About