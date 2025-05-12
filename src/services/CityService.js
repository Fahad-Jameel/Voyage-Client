import axios from "axios";

const fallbackCities = [
  { code: "DAC", name: "Dhaka", airport: "Hazrat Shahjalal International" },
  { code: "CXB", name: "Cox's Bazar", airport: "Cox's Bazar International" },
  { code: "CGP", name: "Chattogram", airport: "Shah Amanat International" },
  { code: "JSR", name: "Jashore", airport: "Jashore Airport" },
  { code: "SPD", name: "Saidpur", airport: "Saidpur Airport" },
];

const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL || "http://192.168.137.34:5000";

export const getAllCities = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/cities`);
    return response.data;
  } catch (error) {
    console.warn("Failed to fetch cities, using fallback data:", error);
    return fallbackCities;
  }
};

export const searchCities = async (query) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/cities/search`, {
      params: { q: query },
    });
    return response.data;
  } catch (error) {
    console.warn(
      "Failed to search cities, using filtered fallback data:",
      error
    );

    return fallbackCities.filter(
      (city) =>
        city.name.toLowerCase().includes(query.toLowerCase()) ||
        city.code.toLowerCase().includes(query.toLowerCase())
    );
  }
};

export const getCityByCode = async (code) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/cities/${code}`);
    return response.data;
  } catch (error) {
    console.warn("Failed to fetch city details, using fallback data:", error);
    return fallbackCities.find((city) => city.code === code) || null;
  }
};

export const getPopularCities = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/cities/popular`);
    return response.data;
  } catch (error) {
    console.warn("Failed to fetch popular cities, using fallback data:", error);

    return fallbackCities.slice(0, 3);
  }
};
