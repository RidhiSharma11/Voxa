import { useState } from "react";
import "./Auth.css";

function Auth({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const endpoint = isLogin ? "login" : "register";

      const body = isLogin
        ? {
            email: formData.email,
            password: formData.password
          }
        : formData;

      const response = await fetch(
        `http://localhost:8000/api/v1/users/${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(body)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed");
      }

      if (isLogin) {
        sessionStorage.setItem("token", data.token);
        sessionStorage.setItem("user", JSON.stringify(data.user));
        onAuthSuccess(data.user);
      } else {
        setMessage("Account created successfully! Please sign in.");
        setIsLogin(true);
        setFormData({
          name: "",
          username: "",
          email: formData.email,
          password: ""
        });
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">

        {/* LEFT: AUTHENTICATION FORM */}
        <section className="auth-left">

          <div className="auth-logo">
            <span>voxa<span className="logo-dot">.</span></span>
          </div>

          <div className="auth-heading">
            <h1>
              {isLogin ? "Welcome back" : "Create an account"}
            </h1>

            <p>
              {isLogin
                ? "Sign in and get back to your conversations."
                : "Sign up and bring your conversations closer."}
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>

            {!isLogin && (
              <>
                <div className="auth-field">
                  <label>Full name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="auth-field">
                  <label>Username</label>
                  <input
                    type="text"
                    name="username"
                    placeholder="Choose a username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                  />
                </div>
              </>
            )}

            <div className="auth-field">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="auth-field">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            {error && (
              <p className="auth-error">{error}</p>
            )}

            {message && (
              <p className="auth-success">{message}</p>
            )}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : isLogin
                  ? "Sign in"
                  : "Create account"}

              <i className="fa-solid fa-arrow-right"></i>
            </button>

          </form>

          <div className="auth-bottom">
            <span>
              {isLogin
                ? "Don't have an account?"
                : "Have an account?"}
            </span>

            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
                setMessage("");
              }}
            >
              {isLogin ? "Sign up" : "Sign in"}
            </button>
          </div>

          <div className="auth-terms">
            Simple. Personal. Connected.
          </div>

        </section>

        {/* RIGHT: IMAGE AND MEETING PREVIEW */}
        <section className="auth-right">

          <div className="photo-overlay"></div>

          <div className="photo-top">
            <span className="photo-tag">VOXA · CONNECT</span>
            <span className="photo-status">
              <span></span> LIVE COLLABORATION
            </span>
          </div>

          <div className="meeting-card task-card">
            <span className="card-dot"></span>
            <strong>Team meeting</strong>
            <small>Connect with your people</small>
          </div>

          <div className="participant-bubbles">
            <span>A</span>
            <span>S</span>
            <span>J</span>
          </div>

          <div className="meeting-calendar">
            <div className="calendar-heading">
              <span>YOUR SCHEDULE</span>
              <i className="fa-regular fa-calendar"></i>
            </div>

            <div className="calendar-days">
              <div><small>MON</small><strong>22</strong></div>
              <div><small>TUE</small><strong>23</strong></div>
              <div><small>WED</small><strong>24</strong></div>
              <div><small>THU</small><strong>25</strong></div>
              <div><small>FRI</small><strong>26</strong></div>
            </div>
          </div>

          <div className="meeting-card daily-card">
            <span className="card-dot"></span>
            <strong>Daily stand-up</strong>
            <small>10:00 AM – 10:30 AM</small>
            <div className="mini-avatars">
              <span>A</span>
              <span>S</span>
              <span>J</span>
            </div>
          </div>

          <div className="photo-bottom">
            <h2>
              Great things happen
              <br />
              when we connect.
            </h2>
            <p>
              Share ideas. Collaborate. Make every conversation count.
            </p>
          </div>

        </section>
      </div>
    </div>
  );
}

export default Auth;
