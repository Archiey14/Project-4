import React from 'react'

const Profile = () => {
  return (
    <div>Welcome Admin

      <button onClick={() => {
  localStorage.removeItem("role");
  navigate("/");
}}></button>
    </div>
  )
}

export default Profile