import axios  from "axios";

const API = axios.create({
    baseURL: "http://localhost:3000"
});
const token = sessionStorage.getItem("token");

export const addUser  = async (payload) => {
    const token = sessionStorage.getItem("token");
    const response = await API.post("profile/AddUser", payload, {
      headers: {
        "auth-token": token,
      },
    });
    return response.data;
};

export const viewUser  = async (payload) => {
    const token = sessionStorage.getItem("token");
    const response = await API.get("profile/userList", {
      headers: {
        "auth-token": token,
      },
    });
    return response.data;
};

export const deleteUser  = async (payload) => {
    const token = sessionStorage.getItem("token");
    console.log(token,"token");
    const response = await API.post("profile/deleteUser", payload, {
      headers: {
        "auth-token": token,
      },
    });
    return response.data;
};



export const updateUser = async (payload) => {
const token = sessionStorage.getItem("token");
    const response = await API.post(
        "/profile/editUser",
        payload,{
      headers: {
        "auth-token": token,
      },
    }
    );

    return response.data;

};
