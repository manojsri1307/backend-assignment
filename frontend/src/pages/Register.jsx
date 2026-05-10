import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import "../styles/register.css";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "user",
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

      await api.post("auth/register/", formData);

      alert("Registration successful");

      navigate("/");

    } catch (error) {

      alert("Registration failed");
    }
  };

return (
  <div className="register-container">

    <h1>Register</h1>

    <form onSubmit={handleSubmit}>

      <input
        type="text"
        name="username"
        placeholder="Username"
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
      />

      <select
        name="role"
        onChange={handleChange}
      >
        <option value="user">
          User
        </option>

        <option value="admin">
          Admin
        </option>
      </select>

      <button type="submit">
        Register
      </button>

    </form>

    <Link to="/">
      Already have an account?
    </Link>

  </div>
);
}

export default Register;