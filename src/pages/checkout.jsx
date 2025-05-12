import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Plane } from "lucide-react";
import Card from "../components/Card";
import Celebration from "./Celebration";
import styles from "../styles/CheckoutPage.module.css";

const FlightDetail = ({ type, flight }) => (
  <div className={styles.flightCard}>
    <div className={styles.flightType}>{type}</div>
    <div className={styles.flightDetails}>
      <div className={styles.timeBlock}>
        <div className={styles.time}>{flight.departureTime}</div>
        <div className={styles.code}>{flight.departureCode}</div>
        <div className={styles.city}>{flight.departureCity}</div>
      </div>
      <div className={styles.flightPath}>
        <div className={styles.flightInfo}>Direct</div>
        <div className={styles.pathLine}>
          <Plane className={styles.planeIcon} size={20} />
        </div>
        <div className={styles.duration}>{flight.duration}</div>
      </div>
      <div className={styles.timeBlock}>
        <div className={styles.time}>{flight.arrivalTime}</div>
        <div className={styles.code}>{flight.arrivalCode}</div>
        <div className={styles.city}>{flight.arrivalCity}</div>
      </div>
    </div>
  </div>
);

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingDetails = location.state;
  const [showCelebration, setShowCelebration] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });

  useEffect(() => {
    if (!bookingDetails) {
      navigate("/");
      return;
    }
  }, [bookingDetails, navigate]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowCelebration(true);
  };

  const handleCelebrationFinish = () => {
    setShowCelebration(false);
  };

  const formatPrice = (price) => {
    return `Rs ${price.toLocaleString()}`;
  };

  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <div className={styles.navContent}>
          <div className={styles.logo}>Voyage</div>
        </div>
      </nav>

      <div className={styles.content}>
        <div className={styles.flightSection}>
          <h2 className={styles.sectionTitle}>Flight Details</h2>

          <FlightDetail
            type="Outbound"
            flight={{
              departureTime: bookingDetails?.departureTime,
              departureCode: bookingDetails?.departureCode,
              departureCity: "Karachi",
              arrivalTime: bookingDetails?.arrivalTime,
              arrivalCode: bookingDetails?.arrivalCode,
              arrivalCity: "Dubai",
              duration: bookingDetails?.duration,
            }}
          />

          {bookingDetails?.isRoundTrip && bookingDetails?.return && (
            <FlightDetail
              type="Return"
              flight={{
                departureTime: bookingDetails.return.departureTime,
                departureCode: bookingDetails?.arrivalCode,
                departureCity: "Dubai",
                arrivalTime: bookingDetails.return.arrivalTime,
                arrivalCode: bookingDetails?.departureCode,
                arrivalCity: "Karachi",
                duration: bookingDetails.return.duration,
              }}
            />
          )}
        </div>

        <div className={styles.grid}>
          <div className={styles.formSection}>
            <Card>
              <div className={styles.cardContent}>
                <h2 className={styles.cardTitle}>Passenger Details</h2>
                <form onSubmit={handleSubmit}>
                  <div className={styles.formGrid}>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className={styles.input}
                      />
                    </div>
                  </div>

                  <h2 className={styles.cardTitle}>Payment Details</h2>
                  <div className={styles.paymentSection}>
                    <div className={styles.formGroup}>
                      <label className={styles.label}>Card Number</label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        required
                        className={styles.input}
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                    <div className={styles.cardDetailsGrid}>
                      {/* Expiry and CVV inputs */}
                    </div>
                  </div>
                </form>
              </div>
            </Card>
          </div>

          <div className={styles.priceSummary}>
            <Card>
              <div className={styles.cardContent}>
                <h2 className={styles.cardTitle}>Price Details</h2>
                <div className={styles.priceDetails}>
                  <div className={styles.priceRow}>
                    <span>Base Fare</span>
                    <span>{formatPrice(bookingDetails?.price)}</span>
                  </div>
                  <div className={styles.priceRow}>
                    <span>Taxes & Fees</span>
                    <span>{formatPrice(bookingDetails?.price * 0.18)}</span>
                  </div>
                  <div className={styles.totalRow}>
                    <span>Total Amount</span>
                    <span>{formatPrice(bookingDetails?.price * 1.18)}</span>
                  </div>
                </div>
                <button onClick={handleSubmit} className={styles.submitButton}>
                  Complete Booking
                </button>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <Celebration show={showCelebration} onFinish={handleCelebrationFinish} />
    </div>
  );
};

export default CheckoutPage;
