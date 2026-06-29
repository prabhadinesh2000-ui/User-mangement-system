import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = axios.create({
    baseURL: "http://localhost:3000"
});
export const login = async (payload) => {

    const response = await API.post("/auth/login", payload);
    console.log("hgfhg",response);
    return response.data;

};

