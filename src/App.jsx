import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import About from "./pages/About";

function App() {
  const role = localStorage.getItem("role");

  return (
    <BrowserRouter>
      <Routes>

        {/* Root Route */}
        <Route
          path="/"
          element={
            role === "admin" ? (
              <Navigate to="/profile" />
            ) : role === "user" ? (
              <Navigate to="/about" />
            ) : (
              <Login />
            )
          }
        />

        {/* Admin */}
        <Route
          path="/profile"
          element={
            role === "admin" ? <Profile /> : <Navigate to="/" />
          }
        />

        {/* User */}
        <Route
          path="/about"
          element={
            role === "user" ? <About /> : <Navigate to="/" />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;