import axios from "axios";

export const api = new axios({
  baseURL: "/api/v1",
  withCredentials: true,
});
