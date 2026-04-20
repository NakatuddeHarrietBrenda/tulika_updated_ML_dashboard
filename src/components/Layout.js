import { Link, useNavigate } from "react-router-dom";
import { FaChartPie, FaUsers, FaLightbulb, FaSmile } from "react-icons/fa";
import "../styles/Dashboard.css";

function Layout({ children }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="app-shell">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2 className="logo">
  <img
    src="/images/logo.jpeg"
    alt="Tulika Tours"
    className="logo-img"
  />
  Tulika Tours
</h2>

        <Link to="/dashboard"><FaChartPie /> Dashboard</Link>
        <Link to="/segmentation"><FaUsers /> Segments</Link>
        <Link to="/recommend"><FaLightbulb /> Recommend</Link>
        <Link to="/sentiment"><FaSmile /> Sentiment</Link>

        <button onClick={logout}>Logout</button>
      </div>

      {/* MAIN CONTENT */}
      <div className="main">
        {children}
      </div>

    </div>
  );
}

export default Layout;