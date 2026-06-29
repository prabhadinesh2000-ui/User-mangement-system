import { useState, useEffect } from "react";
import "./Login.css";
import { updateUser } from "../services/user/userService";
import { useNavigate } from "react-router-dom";
  

function EditUser({user }) {

     const navigate = useNavigate();   
    const [showPopup, setShowPopup] = useState(false);
const [popupMessage, setPopupMessage] = useState("");

    const [form, setForm] = useState({
        fullname: "",
        email: "",
        password: "",
        phone: "",
        address: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");  

        useEffect(() => {
        if (user) {
            setForm(user);
        }
        }, [user]);

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);
        setError("");

        try {

            await updateUser(form);


    
            setPopupMessage("✅ User Updated Successfully");
        setShowPopup(true);

        setTimeout(() => {
          setShowPopup(false);
          
              navigate("/admin");
         
          
      }, 2000);
            

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Unable to update user."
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
                style={{ maxWidth: "700px" }}
            >

                <div className="logo">
                    EDIT
                </div>

                <h2>Edit User</h2>

                <p>Update user details</p>

                <form onSubmit={handleSubmit}>

                    <div className="form-grid">

                        <div className="input-group">
                            <input
                                type="text"
                                name="fullname"
                                placeholder="Full Name"
                                value={form.fullname}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <input
                                type="password"
                                name="password"
                                placeholder="Password"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <input
                                type="text"
                                name="phone"
                                placeholder="Phone Number"
                                value={form.phone}
                                onChange={handleChange}
                            />
                        </div>

                        {/* <div className="input-group">
                            <select
                                name="gender"
                                value={form.gender}
                                onChange={handleChange}
                            >
                                <option value="">Select Gender</option>
                                <option value={1}>Male</option>
                                <option value={2}>Female</option>
                                <option value={3}>Other</option>
                            </select>
                        </div> */}

                        {/* <div className="input-group">
                            <input
                                type="date"
                                name="dob"
                                value={form.dob}
                                onChange={handleChange}
                            />
                        </div> */}

                        {/* <div className="input-group">
                            <input
                                type="text"
                                name="account"
                                placeholder="Account"
                                value={form.account}
                                onChange={handleChange}
                            />
                        </div> */}

                    </div>

                    <div className="input-group">
                        <textarea
                            rows="4"
                            name="address"
                            placeholder="Address"
                            value={form.address}
                            onChange={handleChange}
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
                        {loading ? "Updating..." : "Update User"}
                    </button>

                </form>

            </div>

        </div>

    );

}

export default EditUser;