import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import '../app.css'

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post("/addUser", form);
      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        setMessage("Account created successfully! Redirecting...");
        setTimeout(() => navigate("/home"), 1000);
      } else {
        setMessage(res.data.message);
      }
    } catch (err) {
      setMessage("Signup failed");
    }
    setLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input 
              name="name" 
              placeholder="Full Name" 
              value={form.name}
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-group">
            <input 
              name="email" 
              type="email" 
              placeholder="Email" 
              value={form.email}
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-group">
            <input 
              name="phone" 
              placeholder="Phone" 
              value={form.phone}
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-group">
            <input 
              name="country" 
              placeholder="Country" 
              value={form.country}
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-group">
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          {message && (
            <div className={`message ${message.includes("successful") ? "success" : "error"}`}>
              {message}
            </div>
          )}

          <button type="submit" disabled={loading} className="auth-button">
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>
        <p className="auth-link">
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
}