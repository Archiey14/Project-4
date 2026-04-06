import { Link } from "react-router-dom";

const Navbar = () => {
  const role = localStorage.getItem("role");

  return (
    <div>
      <Link to="/">Home</Link>

      {role === "admin" && <Link to="/profile">Profile</Link>}
      {role === "user" && <Link to="/about">About</Link>}
    </div>
  );
};

export default Navbar;