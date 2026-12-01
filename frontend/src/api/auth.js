
import axios from "axios";

const API = axios.create({
  baseURL: "https://chloroscan-y5cl.onrender.com",
});

const authHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem("token")}`,
});

export const signup = (data) => API.post("/auth/signup", data);

export const login = (data) => API.post("/auth/login", data);

export const googleLogin = (token) =>
  API.post("/auth/google", { token });

export const checkPlant = (plantId) =>
  API.get(`/myplants/check/${plantId}`, {
    headers: authHeaders(),
  });

export const addPlant = (plantId) =>
  API.post(`/myplants/${plantId}`, {}, {
    headers: authHeaders(),
  });

export const removePlant = (plantId) =>
  API.delete(`/myplants/${plantId}`, {
    headers: authHeaders(),
  });

export const getMyPlants = () =>
  API.get("/myplants", {
    headers: authHeaders(),
  });

export const searchPlants = (query) =>
  API.get(`/plants/search?query=${encodeURIComponent(query)}`, {
    headers: authHeaders(),
  });

export const createReminder = (data) =>
  API.post("/reminders/", data, {
    headers: authHeaders(),
  });

export const getReminders = () =>
  API.get("/reminders/", {
    headers: authHeaders(),
  });

export const completeReminder = (id) =>
  API.put(`/reminders/${id}/complete`, {}, {
    headers: authHeaders(),
  });

export const getDashboardReminder = () =>
  API.get("/reminders/dashboard", {
    headers: authHeaders(),
  });

export const deleteReminder = (id) =>
  API.delete(`/reminders/${id}`, {
    headers: authHeaders(),
  });

export const getWeatherAdvice = (lat, lon) =>
  API.get(`/weather-advice/${lat}/${lon}`);

export const getRecommendedPlants = (lat, lon) =>
  API.get(`/recommended-plants/${lat}/${lon}`);

// PLANT DISEASE DETECTION
export const predictDisease = (imageFile, organ = "auto") => {
  const formData = new FormData();

  formData.append("file", imageFile);
  formData.append("organ", organ);

  return API.post("/disease/predict", formData, {
    headers: {
      ...authHeaders(),
    },
  });
};
