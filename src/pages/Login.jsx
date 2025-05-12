import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import authService from "../services/AuthService";
import styles from "../styles/LoginPage.module.css";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [generalError, setGeneralError] = useState("");

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setEmailError("Email is required");
      return false;
    }
    if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email");
      return false;
    }
    setEmailError("");
    return true;
  };

  const validatePassword = (password) => {
    if (!password) {
      setPasswordError("Password is required");
      return false;
    }
    if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters");
      return false;
    }
    setPasswordError("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);

    if (isEmailValid && isPasswordValid) {
      try {
        const response = await authService.login(email, password);
        if (response && response.userId) {
          localStorage.setItem("userId", response.userId);
          console.log("Login successful:", response);

          window.location.href = "/";
        } else {
          setGeneralError("Login failed. Please try again.");
        }
      } catch (error) {
        // Display error message
        setGeneralError(error.message || "An error occurred during login.");
      }
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.loginWrapper}>
        {/* Logo */}
        <div className={styles.logoSection}>
          <h1 className={styles.logo}>Voyage™</h1>
          <p className={styles.welcomeText}>
            Welcome back! Please login to continue
          </p>
        </div>

        {/* Login Form */}
        <div className={styles.formContainer}>
          <form onSubmit={handleSubmit} className={styles.form}>
            {/* Email Input */}
            <div className={styles.inputGroup}>
              <label className={styles.label}>Email Address</label>
              <div className={styles.inputWrapper}>
                <div className={styles.inputIcon}>
                  <Mail size={20} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) validateEmail(e.target.value);
                  }}
                  className={`${styles.input} ${
                    emailError ? styles.inputError : ""
                  }`}
                  placeholder="Enter your email"
                />
              </div>
              {emailError && <p className={styles.errorText}>{emailError}</p>}
            </div>

            {/* Password Input */}
            <div className={styles.inputGroup}>
              <label className={styles.label}>Password</label>
              <div className={styles.inputWrapper}>
                <div className={styles.inputIcon}>
                  <Lock size={20} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordError) validatePassword(e.target.value);
                  }}
                  className={`${styles.input} ${
                    passwordError ? styles.inputError : ""
                  }`}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={styles.passwordToggle}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {passwordError && (
                <p className={styles.errorText}>{passwordError}</p>
              )}
            </div>

            {/* General Error Message */}
            {generalError && <p className={styles.errorText}>{generalError}</p>}

            {/* Forgot Password Link */}
            <div className={styles.forgotPassword}>
              <a href="#" className={styles.link}>
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <button type="submit" className={styles.loginButton}>
              Login
            </button>
          </form>

          {/* Sign Up Link */}
          <div className={styles.signupSection}>
            <p className={styles.signupText}>
              Don't have an account?{" "}
              <a href="/signup" className={styles.signupLink}>
                Sign up
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
