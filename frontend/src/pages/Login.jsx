import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import "../styles/login.css";


function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const response = await api.post(
        "auth/login/",
        formData
      );

      localStorage.setItem(
        "token",
        response.data.access
      );

      alert("Login successful");

      navigate("/dashboard");

    } catch (error) {

      alert("Invalid credentials");
    }
  };

  useEffect(() => {

  const token = localStorage.getItem("token");

  if (token) {
    navigate("/dashboard");
  }

}, []);

 return (
  <div className="login-container">

    <h1>Login</h1>

    <form onSubmit={handleSubmit}>

      <input
        type="text"
        name="username"
        placeholder="Username"
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
      />

      <button type="submit">
        Login
      </button>

    </form>

    <Link to="/register">
      Create Account
    </Link>

  </div>
);
}

export default Login;