import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const TrackerContext = createContext();
export const useTracker = () => useContext(TrackerContext);

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

const storedToken = localStorage.getItem("token");
if (storedToken) {
  api.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`;
}

export const TrackerProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [periods, setPeriods] = useState([]);
  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUserId = localStorage.getItem("userId");
    const storedUsername = localStorage.getItem("username");

    if (storedToken && storedUserId && storedUsername) {
      setToken(storedToken);
      setUser({ userId: storedUserId, username: storedUsername });
      api.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`;
    }

    setIsLoading(false);
  }, []);

  // Update token header whenever token changes
  useEffect(() => {
    if (token) {
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }
  }, [token]);

  const login = async (credentials) => {
    try {
      const response = await api.post("/auth/login", credentials);
      const { token, userId, username } = response.data;

      // Store in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("userId", userId);
      localStorage.setItem("username", username);

      // Update state and headers
      setToken(token);
      setUser({ userId, username });
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      // Fetch user data
      await fetchUserHistory(userId);
      return true;
    } catch (error) {
      console.error("Login error:", error);
      return false;
    }
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
    setToken(null);
    setPeriods([]);
    setNotes([]);
  };

  const fetchUserHistory = async (providedUserId) => {
    try {
      const userId = providedUserId || localStorage.getItem("userId");
      const storedToken = localStorage.getItem("token");

      if (!userId || !storedToken) {
        console.warn("Missing userId or token for fetch");
        return;
      }
      api.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`;

      const [periodRes, noteRes] = await Promise.all([
        api.get(`/period/all/${userId}`),
        api.get(`/notes/user/${userId}`),
      ]);

      setPeriods(periodRes.data);
      setNotes(noteRes.data);
    } catch (error) {
      console.error("Fetch history error:", error);
    }
  };

  const addPeriod = async (periodData) => {
    try {
      const userId = localStorage.getItem("userId");
      const storedToken = localStorage.getItem("token");

      if (!userId || !storedToken) {
        console.warn("Cannot add period — userId or token missing");
        return;
      }

      api.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`;
      await api.post("/period/add", { ...periodData, userId });
      await fetchUserHistory(userId);
    } catch (error) {
      console.error("Add Period error:", error);
    }
  };

  const addNote = async (noteData) => {
    try {
      const userId = localStorage.getItem("userId");
      const storedToken = localStorage.getItem("token");

      if (!userId || !storedToken) {
        console.warn("Cannot add note — userId or token missing");
        return;
      }

      api.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`;
      await api.post("/notes/add", { ...noteData, userId });
      await fetchUserHistory(userId);
    } catch (error) {
      console.error("Add Note error:", error);
    }
  };

  return (
    <TrackerContext.Provider
      value={{
        user,
        token,
        isLoading,
        login,
        logout,
        addPeriod,
        addNote,
        periods,
        notes,
        fetchUserHistory,
      }}
    >
      {children}
    </TrackerContext.Provider>
  );
};
