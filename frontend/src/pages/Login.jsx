import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import '../app.css'

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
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
      const res = await API.post("/loginUser", form);
      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        setMessage("Login successful! Redirecting...");
        setTimeout(() => navigate("/home"), 1000);
      } else {
        setMessage(res.data.message);
      }
    } catch (err) {
      setMessage("Login failed");
    }
    setLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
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
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <p className="auth-link">
          Don't have an account? <a href="/signup">Sign up</a>
        </p>
      </div>
    </div>
  );
}