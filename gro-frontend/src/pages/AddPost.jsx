import { useState } from "react";
import "./User.css";
import { addPost } from "../services/post/postService";
import { useNavigate } from "react-router-dom";

function AddPost() {
const navigate = useNavigate();   
    const [showPopup, setShowPopup] = useState(false);
const [popupMessage, setPopupMessage] = useState("");

    const currentUser = JSON.parse(sessionStorage.getItem("user"));

    const [form, setForm] = useState({
        title: "",
        description: ""
    });

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        setError("");

        try {

            const payload = {

                title: form.title,

                description: form.description,

                created_by: currentUser.userId

            };

            console.log("Payload", payload);

            await addPost(payload);

    // const userss = sessionStorage.getItem("user");

        console.group(currentUser.role)
                setPopupMessage("✅ Post Added successfull");
                setShowPopup(true);
                setTimeout(() => {
                  if (currentUser.role === "Admin") {
                       console.log("fkjn"); 
                      navigate("/admin");
                       
                    } else {
                        navigate("/user");
                    }
                setShowPopup(false);
                }, 2000); 

                




            setForm({

                title: "",

                description: ""

            });

        } catch (err) {

            console.log(err);

            setError(

                err.response?.data?.message ||

                "Unable to create post."

            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="login-container">
 {showPopup && (
    <div style={{
        position: "fixed",
        top: "30px",
        right: "30px",
        background: "#4f46e5",
        color: "white",
        padding: "16px 28px",
        borderRadius: "12px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        fontSize: "16px",
        fontWeight: "600",
        zIndex: 999999
    }}>
        {popupMessage}
    </div>
)}
            <div
                className="login-card"
                style={{ maxWidth: "750px" }}
            >

                <div className="logo">

                   ADD

                </div>

                <h2>Create Post</h2>

                <p>Create a new post</p>

                <form onSubmit={handleSubmit}>

                    <div className="input-group">

                        <input

                            type="text"

                            name="title"

                            placeholder="Post Title"

                            value={form.title}

                            onChange={handleChange}

                            required

                        />

                    </div>

                    <div className="input-group">

                        <textarea

                            rows="8"

                            name="description"

                            placeholder="Write your post here..."

                            value={form.description}

                            onChange={handleChange}

                            required

                        />

                    </div>

                    {error && (

                        <div className="error">

                            {error}

                        </div>

                    )}

                    <button

                        type="submit"

                        disabled={loading}

                    >

                        {

                            loading

                                ?

                                "Creating..."

                                :

                                "Create Post"

                        }

                    </button>

                </form>

            </div>

        </div>

    );

}

export default AddPost;