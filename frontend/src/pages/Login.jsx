
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await api.post("/auth/login", {
                email,
                password,
            });

            const authData = response.data.data;

            // Store JWT token
            localStorage.setItem("token", authData.token);

            // Store basic user information
            localStorage.setItem(
                "user",
                JSON.stringify({
                    userId: authData.userId,
                    fullName: authData.fullName,
                    email: authData.email,
                    roles: authData.roles,
                })
            );

            // Navigate to home screen
            navigate("/");
            window.location.reload();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Login failed. Please check your credentials."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-decoration">
                <div className="auth-food">🍔</div>

                <h1>Welcome back, food lover!</h1>

                <p>
                    Your favourite meals are just a few clicks away.
                </p>
            </div>

            <div className="auth-container">
                <div className="auth-card">

                    <Link to="/" className="auth-brand">
                        Foodie
                    </Link>

                    <h2>Welcome Back</h2>

                    <p className="auth-subtitle">
                        Login to continue your Foodie journey.
                    </p>

                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <button
                            type="submit"
                            className="auth-submit"
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>

                    </form>

                    <p className="auth-switch">
                        Don't have an account?{" "}
                        <Link to="/register">Sign Up</Link>
                    </p>

                </div>
            </div>
        </div>
    );
}

export default Login;
