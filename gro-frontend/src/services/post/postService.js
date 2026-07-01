import axios  from "axios";

const API = axios.create({
    baseURL: "http://localhost:3000"
});
const token = sessionStorage.getItem("token");

export const viewPost  = async (payload) => {
    const token = sessionStorage.getItem("token");
    console.log("before calllll",token);
    const response = await API.get("/post/ViewPost", {
      headers: {
        "auth-token": token,
      },
    });
    return response;
};


export const addPost = async (payload) => {

    const token = sessionStorage.getItem("token");
    const response = await API.post(
        "/post/addPost",
        payload,
        {
            headers: {
                "auth-token": token,
            }
        }
    );
    return response.data;
};

export const toggleLike = async (payload) => {
      const token = sessionStorage.getItem("token");
  const response = await API.post(
        "/post/toggleLike",
        payload,
        {
            headers: {
                "auth-token": token
            }
        }
    );

};

export const addcomment = async (payload) => {
      const token = sessionStorage.getItem("token");
  const response = await API.post(
        "/post/addcomment",
        payload,
        {
            headers: {
                "auth-token": token
            }
        }
    );

};




export const deletePost = async (payload) => {


     const token = sessionStorage.getItem("token");
  const response = await API.post(
        "/post/deletePost",
        payload,
        {
            headers: {
                "auth-token": token
            }
        }
    );

};
