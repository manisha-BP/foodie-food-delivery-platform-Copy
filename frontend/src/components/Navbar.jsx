
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
        window.location.reload();
    };

    return (
        <nav className="navbar">

            <Link to="/" className="brand">
                <span className="brand-icon">F</span>
                Foodie
            </Link>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <a href="/#categories">Categories</a>
                <a href="/#restaurants">Restaurants</a>
            </div>

            <div className="nav-actions">

                {token && user ? (
                    <>
            <span className="login-link">
              Hi, {user.fullName}
            </span>

                        <button
                            onClick={handleLogout}
                            className="signup-btn"
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="login-link">
                            Login
                        </Link>

                        <Link to="/register" className="signup-btn">
                            Sign Up
                        </Link>
                    </>
                )}

            </div>
        </nav>
    );
}

export default Navbar;
