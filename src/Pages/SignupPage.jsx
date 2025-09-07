import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function SignupPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }

    // Get existing users safely
    let users = [];
    try {
      const storedUsers = JSON.parse(localStorage.getItem("users"));
      if (Array.isArray(storedUsers)) {
        users = storedUsers;
      }
    } catch (err) {
      console.error("Error parsing users from localStorage:", err);
    }

    // Trim email before saving
    const email = formData.email.trim();

    // Check if account already exists
    const userExists = users.some((user) => user.email === email);
    if (userExists) {
      alert("Account already exists with this email");
      return;
    }

    // Create new user object (don't store confirmPassword)
    const newUser = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: email,
      password: formData.password,
    };

    // Add and save to localStorage
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    // Set session login
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    alert("Account created successfully!");
    navigate("/home");
  };

  return (
    <div className="signUpContainer">
      <div className="signupPageHeader">
        <div className="logo">
          <h1>
            <i className="bx bx-shopping-bag"></i> ShopSmart
          </h1>
        </div>
        <div className="logInButton">
          <Link to="/">Log In</Link>
        </div>
      </div>

      <div className="signUpForm">
        <form className="Form" onSubmit={handleSubmit}>
          <h1>Sign Up</h1>
          <div className="inputs">
            <div className="inputBox">
              <i className="bx bxs-user"></i>
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="inputBox">
              <i className="bx bxs-user"></i>
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="inputBox">
              <i className="bx bxl-gmail"></i>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="inputBox">
              <i className="bx bxs-lock-alt"></i>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <div className="inputBox">
              <i className="bx bxs-lock-alt"></i>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
            <div className="createAccountBtn">
              <button type="submit">Create Account</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SignupPage;
