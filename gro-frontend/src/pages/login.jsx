import { useState, useContext } from "react";
import "./Login.css";
import "./Common.css";
import { login } from "../services/authService";
import { AuthContext } from "../services/AuthContext";
import { useNavigate } from "react-router-dom";
// import Popup from "./Popup";
// import "./Popup.css";
 

function Login() {
  const { setUser } = useContext(AuthContext);
    const navigate = useNavigate();   
    const [showPopup, setShowPopup] = useState(false);
const [popupMessage, setPopupMessage] = useState("");

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {


    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const data = await login(form);

     // localStorage.setItem("token", data.token);
      // Store in Session Storage
        sessionStorage.setItem("token", data.access_token);
        sessionStorage.setItem("user", JSON.stringify(data.user));

      setUser(data.user);
      setPopupMessage("✅ Login Successful");
      setShowPopup(true);

      setTimeout(() => {
          setShowPopup(false);
          if (data.user.role === "Admin") {
              navigate("/admin");
          } else {
              navigate("/user");
          }
      }, 2000);  // 5 seconds so you can see it

    } catch (err) {
      setError(err.response?.data?.message || "Invalid Credentials");
    } finally {
      setLoading(false);
    }

    
  };

  return (
    

    <div className="login-container">
         {showPopup && (
    <div style={{
        position: "fixed",
        top: "30px",
        right: "30px",
        background: "#4f46e5",
        color: "white",
        padding: "16px 28px",
        borderRadius: "12px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        fontSize: "16px",
        fontWeight: "600",
        zIndex: 999999
    }}>
        {popupMessage}
    </div>
)}
      <div className="login-card">
        <div className="logo">LOGIN</div>

        <h2>Welcome Back</h2>

        <p>Login to continue</p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <span
              className="show-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>

          {error && <div className="error">{error}</div>}

          <button disabled={loading}>
            {loading ? "Signing In..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
