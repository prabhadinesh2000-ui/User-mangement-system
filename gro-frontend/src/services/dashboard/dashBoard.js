import axios  from "axios";

const API = axios.create({
    baseURL: "http://localhost:3000"
});
const token = sessionStorage.getItem("token");

export const getstats  = async () => {
    const token = sessionStorage.getItem("token");
    const response = await API.get("/dashboard/stats", {
      headers: {
        "auth-token": token,
      },
    });
    return response;
};
export const getrecentUsers  = async () => {
    const token = sessionStorage.getItem("token");
    const response = await API.get("/dashboard/recentUsers", {
      headers: {
        "auth-token": token,
      },
    });
    return response;
};
export const getrecentPosts  = async () => {
    const token = sessionStorage.getItem("token");
    const response = await API.get("/dashboard/recentPosts", {
      headers: {
        "auth-token": token,
      },
    });
    return response;
};

export const getWeeklyPosts = async () => {
    const token = sessionStorage.getItem("token");
    const response = await API.get("/dashboard/weekly-posts", {
      headers: {
        "auth-token": token,
      },
    });
    return response;
};