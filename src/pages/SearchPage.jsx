import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Plane, Bus, Filter, Bell, ArrowRight } from "lucide-react";
import Card from "../components/Card";
import styles from "../styles/SearchResults.module.css";

const SearchResultsPage = () => {
  const [selectedFilter, setSelectedFilter] = useState("price");
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = location.state;

  useEffect(() => {
    if (!searchParams) {
      navigate("/");
      return;
    }
  }, [searchParams, navigate]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
    });
  };

  const summaryData = searchParams
    ? {
        tripType: searchParams.isRoundTrip ? "Round Trip" : "One Way",
        passengers: "1 Adult",
        origin: searchParams.departure.code,
        destination: searchParams.arrival.code,
        departureDate: formatDate(searchParams.departureDate),
        returnDate: searchParams.returnDate
          ? formatDate(searchParams.returnDate)
          : null,
        transportType: searchParams.transportType,
      }
    : null;

  const flights = [
    {
      id: 1,
      airline:
        searchParams?.departure.city + " to " + searchParams?.arrival.city,
      price: 250000,
      originalPrice: 300000,
      deal: true,
      departureTime: "10:00",
      arrivalTime: "13:30",
      departureCode: searchParams?.departure.code,
      arrivalCode: searchParams?.arrival.code,
      duration: "3h 30m",
      rating: 4.5,
      return: searchParams?.isRoundTrip
        ? {
            departureTime: "15:00",
            arrivalTime: "18:30",
            duration: "3h 30m",
          }
        : null,
    },

    {
      id: 2,
      airline:
        searchParams?.departure.city + " to " + searchParams?.arrival.city,
      price: 250000,
      originalPrice: 300000,
      deal: true,
      departureTime: "10:00",
      arrivalTime: "13:30",
      departureCode: searchParams?.departure.code,
      arrivalCode: searchParams?.arrival.code,
      duration: "3h 30m",
      rating: 4.5,
      return: searchParams?.isRoundTrip
        ? {
            departureTime: "15:00",
            arrivalTime: "18:30",
            duration: "3h 30m",
          }
        : null,
    },
    {
      id: 3,
      airline:
        searchParams?.departure.city + " to " + searchParams?.arrival.city,
      price: 250000,
      originalPrice: 300000,
      deal: true,
      departureTime: "10:00",
      arrivalTime: "13:30",
      departureCode: searchParams?.departure.code,
      arrivalCode: searchParams?.arrival.code,
      duration: "3h 30m",
      rating: 4.5,
      return: searchParams?.isRoundTrip
        ? {
            departureTime: "15:00",
            arrivalTime: "18:30",
            duration: "3h 30m",
          }
        : null,
    },
  ];

  const getSortedFlights = () => {
    switch (selectedFilter) {
      case "price":
        return [...flights].sort((a, b) => a.price - b.price);
      case "duration":
        return [...flights].sort((a, b) => {
          const getDurationInMinutes = (duration) => {
            const [hours, minutes] = duration.split("h ")[0].trim().split(":");
            return parseInt(hours) * 60 + parseInt(minutes || 0);
          };
          return (
            getDurationInMinutes(a.duration) - getDurationInMinutes(b.duration)
          );
        });
      case "rating":
        return [...flights].sort((a, b) => b.rating - a.rating);
      default:
        return flights;
    }
  };

  const sortedFlights = getSortedFlights();

  return (
    <div className={styles.container}>
      {/* Navigation */}
      <nav className={styles.navbar}>
        <div className={styles.navContent}>
          <div className={styles.logo}>Voyage™</div>
          <div className={styles.navActions}>
            <button className={styles.loginButton}>Log in</button>
          </div>
        </div>
      </nav>

      {/* Search Summary */}
      <div className={styles.searchSummary}>
        <div className={styles.summaryContent}>
          <div className={styles.summaryInfo}>
            {summaryData?.transportType === "flight" ? (
              <Plane className={styles.planeIcon} size={24} />
            ) : (
              <Bus className={styles.busIcon} size={24} />
            )}
            <div>
              <div className={styles.summaryLabel}>
                {`${summaryData?.tripType}, ${summaryData?.passengers}`}
              </div>
              <div className={styles.summaryValue}>
                {`${summaryData?.origin} - ${summaryData?.destination}`}
              </div>
            </div>
            <div className={styles.divider} />
            <div>
              <div className={styles.summaryLabel}>
                {summaryData?.returnDate ? "Departure - Return" : "Departure"}
              </div>
              <div className={styles.summaryValue}>
                {summaryData?.returnDate
                  ? `${summaryData.departureDate} - ${summaryData.returnDate}`
                  : summaryData?.departureDate}
              </div>
            </div>
            <button
              className={styles.modifyButton}
              onClick={() => navigate("/")}
            >
              Modify Search
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.mainContent}>
        <div className={styles.grid}>
          {/* Filters Sidebar */}
          <div className={styles.sidebar}>
            <Card className={styles.filterCard}>
              <div className={styles.filterHeader}>
                <Filter size={20} />
                Sort By
              </div>
              <div className={styles.filterSection}>
                <div className={styles.filterGroup}>
                  <label className={styles.radioLabel}>
                    <input
                      type="radio"
                      name="sortBy"
                      value="price"
                      checked={selectedFilter === "price"}
                      onChange={(e) => setSelectedFilter(e.target.value)}
                      className={styles.radioInput}
                    />
                    Lowest Price
                  </label>
                  <label className={styles.radioLabel}>
                    <input
                      type="radio"
                      name="sortBy"
                      value="duration"
                      checked={selectedFilter === "duration"}
                      onChange={(e) => setSelectedFilter(e.target.value)}
                      className={styles.radioInput}
                    />
                    Shortest Duration
                  </label>
                  <label className={styles.radioLabel}>
                    <input
                      type="radio"
                      name="sortBy"
                      value="rating"
                      checked={selectedFilter === "rating"}
                      onChange={(e) => setSelectedFilter(e.target.value)}
                      className={styles.radioInput}
                    />
                    Highest Rated
                  </label>
                </div>
              </div>
            </Card>
          </div>

          {/* Results */}
          <div className={styles.results}>
            {/* No Flights Message */}
            {flights.length === 0 ? (
              <Card className={styles.noFlights}>
                <Plane size={48} className={styles.noFlightsIcon} />
                <h3 className={styles.noFlightsTitle}>No Flights Found</h3>
                <p className={styles.noFlightsMessage}>
                  We couldn't find any flights matching your criteria. Try
                  adjusting your search parameters or selecting different dates.
                </p>
              </Card>
            ) : (
              <div className={styles.flightsList}>
                {flights.map((flight) => (
                  <Card key={flight.id} className={styles.flightCard}>
                    {/* Departure Details */}
                    <div className={styles.flightHeader}>
                      <div className={styles.airline}>
                        <div className={styles.airlineIcon}>
                          <Plane size={32} />
                        </div>
                        <div>
                          <div className={styles.airlineName}>
                            {flight.airline}
                          </div>
                          <div className={styles.tripType}>
                            {searchParams?.isRoundTrip
                              ? "Round Trip"
                              : "One Way"}
                          </div>
                          {flight.deal && (
                            <div className={styles.dealBadge}>
                              <Bell size={14} />
                              Special Deal
                            </div>
                          )}
                        </div>
                      </div>
                      <div className={styles.priceSection}>
                        <div>
                          {flight.originalPrice && (
                            <div className={styles.promoPrice}>
                              Rs {flight.originalPrice.toLocaleString()}
                            </div>
                          )}
                          <div
                            className={
                              flight.deal
                                ? styles.discountedPrice
                                : styles.price
                            }
                          >
                            Rs {flight.price.toLocaleString()}
                          </div>
                        </div>
                        <button
                          className={styles.selectButton}
                          onClick={() =>
                            navigate("/checkout", {
                              state: {
                                ...flight,
                                transportType: searchParams.transportType,
                                isRoundTrip: searchParams.isRoundTrip,
                                departureDate: searchParams.departureDate,
                                returnDate: searchParams.returnDate,
                                passengers: "1 Adult",
                              },
                            })
                          }
                        >
                          Select
                        </button>
                      </div>
                    </div>

                    {/* Flight Details */}
                    <div className={styles.flightDetails}>
                      {/* Outbound Leg */}
                      <div className={styles.leg}>
                        <div className={styles.times}>
                          <div>
                            <div className={styles.time}>
                              {flight.departureTime}
                            </div>
                            <div className={styles.airport}>
                              {flight.departureCode}
                            </div>
                          </div>
                          <ArrowRight className={styles.arrow} />
                          <div>
                            <div className={styles.time}>
                              {flight.arrivalTime}
                            </div>
                            <div className={styles.airport}>
                              {flight.arrivalCode}
                            </div>
                          </div>
                        </div>
                        <div className={styles.duration}>
                          Direct • {flight.duration}
                        </div>
                      </div>

                      {/* Return Leg (Only for Round Trip) */}
                      {searchParams?.isRoundTrip && flight.return && (
                        <div className={styles.leg}>
                          <div className={styles.times}>
                            <div>
                              <div className={styles.time}>
                                {flight.return.departureTime}
                              </div>
                              <div className={styles.airport}>
                                {flight.arrivalCode}
                              </div>
                            </div>
                            <ArrowRight className={styles.arrow} />
                            <div>
                              <div className={styles.time}>
                                {flight.return.arrivalTime}
                              </div>
                              <div className={styles.airport}>
                                {flight.departureCode}
                              </div>
                            </div>
                          </div>
                          <div className={styles.duration}>
                            Direct • {flight.return.duration}
                          </div>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResultsPage;
