import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    setTimeout(() => {
      const result = login(email, password);
      if (result.success) {
        navigate("/");
      } else {
        setError(result.message);
      }
      setIsLoading(false);
    }, 800);
  };

  const fillAdmin = () => {
    setEmail("admin@nexgile.com");
    setPassword("admin123");
  };

  const fillUser = () => {
    setEmail("user@nexgile.com");
    setPassword("user123");
  };

  return (
    <div className="login-container">
      <div className="login-split">
        {/* Left Side: Image and Brand */}
        <div className="login-image-side">
          <div className="login-overlay">
            <div className="brand-logo-large">
              <div className="logo-icon-large">N</div>
              <div className="brand-text-large">
                <span className="brand-name-large">Nexgile</span>
                <span className="brand-subtitle-large">AUTOMOTIVE PORTAL</span>
              </div>
            </div>
            <div className="banner-text">
              <h2>Elevate your dealership operations.</h2>
              <p>The all-in-one platform for modern automotive retail. Manage inventory, sales, service, and customers seamlessly.</p>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="login-form-side">
          <div className="login-form-wrapper">
            <div className="login-header">
              {/* Show mobile logo only on small screens */}
              <div className="brand-logo mobile-only">
                <div className="logo-icon">N</div>
                <div className="brand-text">
                  <span className="brand-name">Nexgile</span>
                  <span className="brand-subtitle">AUTOMOTIVE PORTAL</span>
                </div>
              </div>
              <h2>Welcome Back</h2>
              <p>Sign in to your account to continue</p>
            </div>

            {error && <div className="login-error">{error}</div>}

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <div className="input-wrapper">
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@dealership.com"
                    required
                  />
                  <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="input-wrapper">
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                  <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                </div>
              </div>

              <div className="form-options">
                <label className="remember-me">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <a href="#" className="forgot-password">Forgot password?</a>
              </div>

              <button type="submit" className="login-button btn btn-primary" disabled={isLoading}>
                {isLoading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <div className="login-demo-credentials">
              <p>Demo Credentials</p>
              <div className="demo-buttons">
                <button type="button" onClick={fillAdmin} className="btn btn-secondary btn-sm">Admin Role</button>
                <button type="button" onClick={fillUser} className="btn btn-secondary btn-sm">User Role</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
