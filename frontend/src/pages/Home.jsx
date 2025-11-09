import { useNavigate } from "react-router-dom";
import '../app.css'

export default function Home() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="nav-content">
          <h1>Tooliso</h1>
          <div className="nav-user">
            <span>Welcome User!</span>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="home-content">
        <h2>🎉 Congo, you are logged in!</h2>
        <p>Welcome to your dashboard. You have successfully authenticated.</p>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </div>
    </div>
  );
}