import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff, User } from "lucide-react";
import styles from "../styles/LoginPage.module.css";

const SignupPage = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [firstNameError, setFirstNameError] = useState("");
  const [lastNameError, setLastNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");

  const validateName = (name, type) => {
    const setError = type === "first" ? setFirstNameError : setLastNameError;
    if (!name.trim()) {
      setError(`${type === "first" ? "First" : "Last"} name is required`);
      return false;
    }
    if (name.length < 2) {
      setError(
        `${
          type === "first" ? "First" : "Last"
        } name must be at least 2 characters`
      );
      return false;
    }
    setError("");
    return true;
  };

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

  const validateConfirmPassword = (confirmPass) => {
    if (!confirmPass) {
      setConfirmPasswordError("Please confirm your password");
      return false;
    }
    if (confirmPass !== password) {
      setConfirmPasswordError("Passwords do not match");
      return false;
    }
    setConfirmPasswordError("");
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const isFirstNameValid = validateName(firstName, "first");
    const isLastNameValid = validateName(lastName, "last");
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);
    const isConfirmPasswordValid = validateConfirmPassword(confirmPassword);

    if (
      isFirstNameValid &&
      isLastNameValid &&
      isEmailValid &&
      isPasswordValid &&
      isConfirmPasswordValid
    ) {
      console.log("Signup attempted with:", {
        firstName,
        lastName,
        email,
        password,
      });
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.loginWrapper}>
        {/* Logo */}
        <div className={styles.logoSection}>
          <h1 className={styles.logo}>Voyage™</h1>
          <p className={styles.welcomeText}>
            Create your account to get started
          </p>
        </div>

        {/* Signup Form */}
        <div className={styles.formContainer}>
          <form onSubmit={handleSubmit} className={styles.form}>
            {/* First Name Input */}
            <div className={styles.inputGroup}>
              <label className={styles.label}>First Name</label>
              <div className={styles.inputWrapper}>
                <div className={styles.inputIcon}>
                  <User size={20} />
                </div>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => {
                    setFirstName(e.target.value);
                    if (firstNameError) validateName(e.target.value, "first");
                  }}
                  className={`${styles.input} ${
                    firstNameError ? styles.inputError : ""
                  }`}
                  placeholder="Enter your first name"
                />
              </div>
              {firstNameError && (
                <p className={styles.errorText}>{firstNameError}</p>
              )}
            </div>

            {/* Last Name Input */}
            <div className={styles.inputGroup}>
              <label className={styles.label}>Last Name</label>
              <div className={styles.inputWrapper}>
                <div className={styles.inputIcon}>
                  <User size={20} />
                </div>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => {
                    setLastName(e.target.value);
                    if (lastNameError) validateName(e.target.value, "last");
                  }}
                  className={`${styles.input} ${
                    lastNameError ? styles.inputError : ""
                  }`}
                  placeholder="Enter your last name"
                />
              </div>
              {lastNameError && (
                <p className={styles.errorText}>{lastNameError}</p>
              )}
            </div>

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
                    if (confirmPassword)
                      validateConfirmPassword(confirmPassword);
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

            {/* Confirm Password Input */}
            <div className={styles.inputGroup}>
              <label className={styles.label}>Confirm Password</label>
              <div className={styles.inputWrapper}>
                <div className={styles.inputIcon}>
                  <Lock size={20} />
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (confirmPasswordError)
                      validateConfirmPassword(e.target.value);
                  }}
                  className={`${styles.input} ${
                    confirmPasswordError ? styles.inputError : ""
                  }`}
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className={styles.passwordToggle}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
              {confirmPasswordError && (
                <p className={styles.errorText}>{confirmPasswordError}</p>
              )}
            </div>

            {/* Signup Button */}
            <button type="submit" className={styles.loginButton}>
              Sign Up
            </button>
          </form>

          {/* Login Link */}
          <div className={styles.signupSection}>
            <p className={styles.signupText}>
              Already have an account?{" "}
              <a href="/login" className={styles.signupLink}>
                Login
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
