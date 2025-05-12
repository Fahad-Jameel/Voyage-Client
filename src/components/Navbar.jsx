import React from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "../styles/Navbar.module.css";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.logo}>
        TravelHub
      </Link>

      <div className={styles.links}>
        <Link
          to="/search/flight"
          className={location.pathname.includes("flight") ? styles.active : ""}
        >
          Flights
        </Link>
        <Link
          to="/search/bus"
          className={location.pathname.includes("bus") ? styles.active : ""}
        >
          Buses
        </Link>
        <Link
          to="/bookings"
          className={location.pathname === "/bookings" ? styles.active : ""}
        >
          My Bookings
        </Link>
      </div>

      <div className={styles.auth}>
        <Link to="/login" className={styles.loginBtn}>
          Login
        </Link>
        <Link to="/signup" className={styles.signupBtn}>
          Sign Up
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
