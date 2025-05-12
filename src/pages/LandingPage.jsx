import React, { useState, useEffect, useRef } from "react";
import {
  Plane,
  Bus,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import styles from "../styles/LandingPage.module.css";
import { useNavigate } from "react-router-dom";
import { searchCities, getAllCities } from "./../services/CityService";

const LandingPage = () => {
  const [transportType, setTransportType] = useState("flight");
  const [isRoundTrip, setIsRoundTrip] = useState(false);
  const [departureSearch, setDepartureSearch] = useState("");
  const [arrivalSearch, setArrivalSearch] = useState("");
  const [showDepartureCalendar, setShowDepartureCalendar] = useState(false);
  const [showReturnCalendar, setShowReturnCalendar] = useState(false);
  const [selectedDepartureDate, setSelectedDepartureDate] = useState(null);
  const [selectedReturnDate, setSelectedReturnDate] = useState(null);
  const [selectedTourType, setSelectedTourType] = useState("city");
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDepartureCity, setSelectedDepartureCity] = useState(null);
  const [selectedArrivalCity, setSelectedArrivalCity] = useState(null);
  const calendarRef = useRef(null);
  const departureSearchRef = useRef(null);
  const arrivalSearchRef = useRef(null);
  const [cities, setCities] = useState([]);

  useEffect(() => {
    const fetchInitialCities = async () => {
      const citiesData = await getAllCities();
      setCities(citiesData);
    };
    fetchInitialCities();
  }, []);

  // Mock city data
  // const cities = [
  //   { code: "DAC", name: "Dhaka", airport: "Hazrat Shahjalal International" },
  //   { code: "CXB", name: "Cox's Bazar", airport: "Cox's Bazar International" },
  //   { code: "CGP", name: "Chattogram", airport: "Shah Amanat International" },
  //   { code: "JSR", name: "Jashore", airport: "Jashore Airport" },
  //   { code: "SPD", name: "Saidpur", airport: "Saidpur Airport" },
  // ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setShowDepartureCalendar(false);
        setShowReturnCalendar(false);
      }
      // Separate handlers for departure and arrival search
      if (
        departureSearchRef.current &&
        !departureSearchRef.current.contains(event.target)
      ) {
        setDepartureSearch("");
      }
      if (
        arrivalSearchRef.current &&
        !arrivalSearchRef.current.contains(event.target)
      ) {
        setArrivalSearch("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (
      selectedDepartureDate &&
      selectedReturnDate &&
      selectedReturnDate < selectedDepartureDate
    ) {
      setSelectedReturnDate(null);
    }
  }, [selectedDepartureDate]);

  const filteredDepartureCities = departureSearch
    ? cities.filter(
        (city) =>
          city.name.toLowerCase().includes(departureSearch.toLowerCase()) ||
          city.code.toLowerCase().includes(departureSearch.toLowerCase())
      )
    : [];

  const filteredArrivalCities = arrivalSearch
    ? cities.filter(
        (city) =>
          city.name.toLowerCase().includes(arrivalSearch.toLowerCase()) ||
          city.code.toLowerCase().includes(arrivalSearch.toLowerCase())
      )
    : [];

  // Add debounced search effect
  useEffect(() => {
    if (departureSearch) {
      const timer = setTimeout(async () => {
        const results = await searchCities(departureSearch);
        setCities((prevCities) => {
          // Merge new results with existing cities, avoiding duplicates
          const newCities = [...prevCities];
          results.forEach((result) => {
            if (!newCities.find((city) => city.code === result.code)) {
              newCities.push(result);
            }
          });
          return newCities;
        });
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [departureSearch]);

  useEffect(() => {
    if (arrivalSearch) {
      const timer = setTimeout(async () => {
        const results = await searchCities(arrivalSearch);
        setCities((prevCities) => {
          // Merge new results with existing cities, avoiding duplicates
          const newCities = [...prevCities];
          results.forEach((result) => {
            if (!newCities.find((city) => city.code === result.code)) {
              newCities.push(result);
            }
          });
          return newCities;
        });
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [arrivalSearch]);

  const handleCitySelect = (city, type) => {
    if (type === "departure") {
      setSelectedDepartureCity(city);
      setDepartureSearch("");
    } else {
      setSelectedArrivalCity(city);
      setArrivalSearch("");
    }
  };

  const isDateSelectable = (date, isReturnDate = false) => {
    if (!date) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (isReturnDate && selectedDepartureDate) {
      return date >= today && date >= selectedDepartureDate;
    }

    return date >= today;
  };

  const generateCalendarDays = (year, month) => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days = [];

    for (let i = 0; i < firstDay.getDay(); i++) {
      days.push(null);
    }

    for (let i = 1; i <= lastDay.getDate(); i++) {
      days.push(new Date(year, month, i));
    }

    return days;
  };

  const handlePrevMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1)
    );
  };

  const calendarDays = generateCalendarDays(
    currentMonth.getFullYear(),
    currentMonth.getMonth()
  );

  const handleSearch = () => {
    // Validate required fields
    if (
      !selectedDepartureCity ||
      !selectedArrivalCity ||
      !selectedDepartureDate
    ) {
      alert("Please fill in all required fields");
      return;
    }

    // Create search params object
    const searchParams = {
      transportType,
      isRoundTrip,
      departure: {
        city: selectedDepartureCity.name,
        code: selectedDepartureCity.code,
        airport: selectedDepartureCity.airport,
      },
      arrival: {
        city: selectedArrivalCity.name,
        code: selectedArrivalCity.code,
        airport: selectedArrivalCity.airport,
      },
      departureDate: selectedDepartureDate.toISOString(),
      returnDate: selectedReturnDate ? selectedReturnDate.toISOString() : null,
    };

    // Navigate to search page with params
    navigate("/search", {
      state: searchParams,
      // Also add URL search params for bookmarkable URLs
      search: `?from=${selectedDepartureCity.code}&to=${selectedArrivalCity.code}&type=${transportType}&round=${isRoundTrip}`,
    });
  };

  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      {/* Navigation */}
      <nav className={styles.navContainer}>
        <div className={styles.navContent}>
          <div className={styles.logo}>Voyage</div>
          <div className={styles.navLinks}>
            <button
              className={styles.loginButton}
              onClick={() => navigate("/login")}
            >
              Login
            </button>
            <button
              className={styles.signupButton}
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className={styles.heroSection}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              It's A Big World Out There,{" "}
              <span className={styles.underline}>Go VOYAGE!</span>
            </h1>
            <p className={styles.heroDescription}>
              We're here to make your travel dreams a reality. Our intuitive
              search engine scours thousands of flights to bring you the best
              deals tailored to your preferences and budget.
            </p>
            {/* <div className={styles.ratings}>
              <div className={styles.avatarGroup}>
                {[1, 2, 3, 4].map((_, i) => (
                  <div key={i} className={styles.avatar} />
                ))}
              </div>
              <span>5.00 Ratings from 100+ reviews</span>
            </div> */}
          </div>
        </div>

        {/* Search Form */}
        <div className={styles.searchContainer}>
          <div className={styles.transportToggle}>
            <button
              className={`${styles.transportButton} ${
                transportType === "flight" ? styles.active : ""
              }`}
              onClick={() => setTransportType("flight")}
            >
              <Plane size={20} />
              <span>Flight</span>
            </button>
            <button
              className={`${styles.transportButton} ${
                transportType === "bus" ? styles.active : ""
              }`}
              onClick={() => setTransportType("bus")}
            >
              <Bus size={20} />
              <span>Bus</span>
            </button>
          </div>

          <div className={styles.roundTripToggle}>
            <label className={styles.checkbox}>
              <input
                type="checkbox"
                checked={isRoundTrip}
                onChange={(e) => setIsRoundTrip(e.target.checked)}
              />
              <span className={styles.checkmark}>
                <Check size={14} />
              </span>
              Round Trip
            </label>
          </div>

          <div className={styles.searchForm}>
            {/* Departure City Input */}
            <div className={styles.inputGroup} ref={departureSearchRef}>
              <label className={styles.inputLabel}>DEPARTURE CITY</label>
              <div className={styles.inputWrapper}>
                {transportType === "flight" ? (
                  <Plane size={20} />
                ) : (
                  <Bus size={20} />
                )}
                <input
                  type="text"
                  value={
                    selectedDepartureCity
                      ? `${selectedDepartureCity.name} (${selectedDepartureCity.code})`
                      : departureSearch
                  }
                  onChange={(e) => {
                    if (!selectedDepartureCity) {
                      setDepartureSearch(e.target.value);
                    }
                  }}
                  onFocus={() => {
                    if (selectedDepartureCity) {
                      setSelectedDepartureCity(null);
                      setDepartureSearch("");
                    }
                  }}
                  placeholder="Enter city or airport code"
                  className={styles.input}
                />
              </div>
              {departureSearch &&
                !selectedDepartureCity &&
                filteredDepartureCities.length > 0 && (
                  <div className={styles.suggestions}>
                    {filteredDepartureCities.map((city) => (
                      <div
                        key={city.code}
                        className={styles.suggestionItem}
                        onClick={() => handleCitySelect(city, "departure")}
                      >
                        <div className={styles.cityCode}>{city.code}</div>
                        <div className={styles.cityDetails}>
                          <div>{city.name}</div>
                          <div className={styles.airportName}>
                            {city.airport}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
            </div>

            {/* Arrival City Input */}
            <div className={styles.inputGroup} ref={arrivalSearchRef}>
              <label className={styles.inputLabel}>ARRIVAL CITY</label>
              <div className={styles.inputWrapper}>
                {transportType === "flight" ? (
                  <Plane size={20} />
                ) : (
                  <Bus size={20} />
                )}
                <input
                  type="text"
                  value={
                    selectedArrivalCity
                      ? `${selectedArrivalCity.name} (${selectedArrivalCity.code})`
                      : arrivalSearch
                  }
                  onChange={(e) => {
                    if (!selectedArrivalCity) {
                      setArrivalSearch(e.target.value);
                    }
                  }}
                  onFocus={() => {
                    if (selectedArrivalCity) {
                      setSelectedArrivalCity(null);
                      setArrivalSearch("");
                    }
                  }}
                  placeholder="Enter city or airport code"
                  className={styles.input}
                />
              </div>
              {arrivalSearch &&
                !selectedArrivalCity &&
                filteredArrivalCities.length > 0 && (
                  <div className={styles.suggestions}>
                    {filteredArrivalCities.map((city) => (
                      <div
                        key={city.code}
                        className={styles.suggestionItem}
                        onClick={() => handleCitySelect(city, "arrival")}
                      >
                        <div className={styles.cityCode}>{city.code}</div>
                        <div className={styles.cityDetails}>
                          <div>{city.name}</div>
                          <div className={styles.airportName}>
                            {city.airport}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
            </div>

            <div className={`${styles.inputGroup} ${styles.dateInputs}`}>
              <div className={styles.dateInput}>
                <label className={styles.inputLabel}>DEPARTURE DATE</label>
                <div
                  className={styles.inputWrapper}
                  onClick={() =>
                    setShowDepartureCalendar(!showDepartureCalendar)
                  }
                >
                  <Calendar size={20} />
                  <input
                    type="text"
                    value={
                      selectedDepartureDate
                        ? selectedDepartureDate.toLocaleDateString()
                        : ""
                    }
                    placeholder="Select date"
                    className={styles.input}
                    readOnly
                  />
                </div>
              </div>

              {isRoundTrip && (
                <div className={styles.dateInput}>
                  <label className={styles.inputLabel}>RETURN DATE</label>
                  <div
                    className={styles.inputWrapper}
                    onClick={() => setShowReturnCalendar(!showReturnCalendar)}
                  >
                    <Calendar size={20} />
                    <input
                      type="text"
                      value={
                        selectedReturnDate
                          ? selectedReturnDate.toLocaleDateString()
                          : ""
                      }
                      placeholder="Select date"
                      className={styles.input}
                      readOnly
                    />
                  </div>
                </div>
              )}

              {(showDepartureCalendar || showReturnCalendar) && (
                <>
                  <div
                    className={styles.calendarOverlay}
                    onClick={() => {
                      setShowDepartureCalendar(false);
                      setShowReturnCalendar(false);
                    }}
                  />
                  <div className={styles.calendar} ref={calendarRef}>
                    {/* ... calendar header ... */}
                    <div className={styles.calendarGrid}>
                      {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                        <div key={day} className={styles.calendarDay}>
                          {day}
                        </div>
                      ))}
                      {calendarDays.map((date, index) => (
                        <button
                          key={index}
                          className={`${styles.calendarDate} ${
                            (showDepartureCalendar &&
                              selectedDepartureDate?.toDateString() ===
                                date?.toDateString()) ||
                            (showReturnCalendar &&
                              selectedReturnDate?.toDateString() ===
                                date?.toDateString())
                              ? styles.selected
                              : ""
                          } ${
                            !isDateSelectable(date, showReturnCalendar)
                              ? styles.disabled
                              : ""
                          }`}
                          onClick={() => {
                            if (
                              date &&
                              isDateSelectable(date, showReturnCalendar)
                            ) {
                              if (showDepartureCalendar) {
                                setSelectedDepartureDate(date);
                                setShowDepartureCalendar(false);
                              } else {
                                setSelectedReturnDate(date);
                                setShowReturnCalendar(false);
                              }
                            }
                          }}
                          disabled={!isDateSelectable(date, showReturnCalendar)}
                        >
                          {date ? date.getDate() : ""}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className={styles.searchButtonContainer}>
            <button className={styles.searchButton} onClick={handleSearch}>
              Search {transportType === "flight" ? "Flights" : "Buses"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
