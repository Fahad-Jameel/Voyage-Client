import React from "react";
import styles from "../styles/Celebration.module.css";
import { useNavigate } from "react-router-dom";

const Celebration = ({ show, onFinish }) => {
  const navigate = useNavigate();
  if (!show) return null;
  return (
    <div className={styles.container}>
      <div className={styles.overlay} onClick={onFinish} />
      <div className={styles.content}>
        {/* Balloons */}
        <div className={styles.balloonContainer}>
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className={`${styles.balloon} ${
                i % 3 === 0
                  ? styles.balloonRed
                  : i % 3 === 1
                  ? styles.balloonBlue
                  : styles.balloonYellow
              }`}
              style={{
                left: `${Math.random() * 80 + 10}%`,
                animationDelay: `${Math.random() * 2}s`,
                transform: `translateY(${Math.random() * 20}px)`,
              }}
            />
          ))}
        </div>

        {/* Birthday Message */}
        <div className={styles.messageCard}>
          <h2 className={styles.title}>Mubarak hoo Bara kaam kia hai! 🎉</h2>
          <p className={styles.message}>
            Wishing you a wonderful celebration and safe travels!
          </p>
          <button onClick={() => navigate("/")} className={styles.button}>
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default Celebration;
