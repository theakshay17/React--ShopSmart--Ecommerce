import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Get stored users safely
    let users = [];
    try {
      const storedUsers = JSON.parse(localStorage.getItem("users"));
      if (Array.isArray(storedUsers)) {
        users = storedUsers;
      }
    } catch (err) {
      console.error("Error reading users from localStorage:", err);
    }

    // Find matching user
    const foundUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (foundUser) {
      localStorage.setItem("isLoggedIn", "true"); // store as string
      localStorage.setItem("currentUser", JSON.stringify(foundUser));
      navigate("/home");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="loginContainer">
      <div className="loginPageHeader">
        <div className="logo">
          <h1>
            <i className="bx bx-shopping-bag"></i> ShopSmart
          </h1>
        </div>
        <div className="signUpBtn">
          <Link to="/signup">Sign Up</Link>
        </div>
      </div>

      <div className="loginForm">
        <form onSubmit={handleLogin} className="form">
          <h1>Login</h1>

          {error && <p style={{ color: "red" }}>{error}</p>}

          <div className="inputs">
            <div className="inputBox">
              <i className="bx bxl-gmail"></i>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="inputBox">
              <i className="bx bxs-lock-alt"></i>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="forgotPasswordLink">
              <Link to="/resetpassword">Forgot your password?</Link>
            </div>
            <div className="logInBtn">
              <button type="submit">Log In</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
