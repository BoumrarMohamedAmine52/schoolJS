import axios from "axios";

export const api = axios.create({
  baseURL: "/api/v1",
  withCredentials: true,
});

export const errorMessage = (err) =>
  err?.response?.data?.message || "Something went wrong. Please try again.";
