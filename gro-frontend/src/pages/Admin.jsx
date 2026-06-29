import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AddUser from "./AddUser";
import ViewUsers from "./ViewUsers";
import AddPost from './AddPost';
import ViewPosts from "./ViewPosts";
import EditUser from "./EditUser";
import Dashboard from "./Dashboard";


import "./Admin.css";
function Admin() {
    const navigate = useNavigate();
    const [showPopup, setShowPopup] = useState(false);
const [popupMessage, setPopupMessage] = useState("");

    const [activePage, setActivePage] = useState("dashboard");
    const [selectedUser, setSelectedUser] = useState(null);
    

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

            case "AddUser":
                return <AddUser />;

            case "viewusers":
                return   <ViewUsers
                        setActivePage={setActivePage}
                        setSelectedUser={setSelectedUser}
                    />

            case "addpost":
                return <AddPost />;

            case "viewposts":
                return <ViewPosts />;

            case "edituser":
                return (
                    <EditUser
                    user={selectedUser}
                    />
                );
            case "dashboard":
               return <Dashboard />;
            default:
                 return <Dashboard />;

        }

    };


    return (

        <div className="admin-container">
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
                    onClick={() => setActivePage("dashboard")}
                >
                   📊 Dashboard
                </button>

                <button
                    onClick={() => setActivePage("AddUser")}
                >
                      👤 Create User
                </button>

                <button
                    onClick={() => setActivePage("viewusers")}
                >
                     👥 View Users
                </button>

                <button
                    onClick={() => setActivePage("addpost")}
                >
                    ✍️ Add Post
                </button>

                <button
                    onClick={() => setActivePage("viewposts")}
                >
                    📄 View Posts
                </button>
                <button onClick={logout}>
                    🚪 Logout
                </button>

                

            </div>

            <div className="content">

                <div className="topbar">

                    <h2>Admin Panel</h2>
                    <span>Hai👋</span>


                </div>

                {renderPage()}

            </div>

        </div>

    );

}

export default Admin;