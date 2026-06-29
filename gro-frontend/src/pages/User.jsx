import { useState } from "react";
import { useNavigate } from "react-router-dom";

import ViewPosts from "./ViewPosts";
import AddPost from "./AddPost";

import "./User.css";


function User() {

    const navigate = useNavigate();
    const [showPopup, setShowPopup] = useState(false);
const [popupMessage, setPopupMessage] = useState("");


    const [activePage, setActivePage] = useState("viewposts");

    const logout = () => {
       sessionStorage.clear();

         setPopupMessage("✅ logout successfully");
       setShowPopup(true);

      setTimeout(() => {
          setShowPopup(false);
          navigate("/login");  
      }, 2300); 
    
    //alert('logout successfully');
    // navigate("/login");  
    };

    const renderPage = () => {

        switch (activePage) {

            case "addpost":
                return <AddPost />;

            case "viewposts":
            default:
                return <ViewPosts />;

        }

    };

    return (

        <div className="user-container">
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
            <div className="sidebar">

                <h2>Welcome</h2>

                <button
                    className={activePage === "viewposts" ? "active" : ""}
                    onClick={() => setActivePage("viewposts")}
                >
                    📄 View Posts
                </button>

                <button
                    className={activePage === "addpost" ? "active" : ""}
                    onClick={() => setActivePage("addpost")}
                >
                    ✍️ Add Post
                </button>

                <button onClick={logout}>
                    🚪 Logout
                </button>

            </div>

            <div className="content">

                <div className="topbar">

                    <h2>User Panel</h2>

                    <span>Hai👋</span>

                </div>

                {renderPage()}

            </div>

        </div>

    );

}

export default User;