import { useState } from "react";
import "./Login.css";
import { addUser } from "../services/user/userService";
import { useNavigate } from "react-router-dom";


function AddUser() {

  const navigate = useNavigate();   
    const [showPopup, setShowPopup] = useState(false);
const [popupMessage, setPopupMessage] = useState("");
    const currentUser = JSON.parse(sessionStorage.getItem("user"));

  const [form, setForm] = useState({
    fullname: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    gender: "",
    dob: "",
    usertype: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      console.log(form);

      await addUser(form);



      setPopupMessage("✅ User Added Successfully");
      setShowPopup(true);

      setTimeout(() => {
          
          if (currentUser.role === "Admin") {
              navigate("/admin");
          } else {
              navigate("/user");
          }
          setShowPopup(false);
      }, 2000);  


      // alert("User Added Successfully");
    } catch (error) {
      console.log(error);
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
      <div className="login-card" style={{ maxWidth: "700px" }}>
        <div className="logo">ADD</div>

        <h2>Create User</h2>

        <p>Create a new user account.</p>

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
                placeholder="ph Number"
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <input
                type="date"
                name="dob"
                value={form.dob}
                
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option value="1">Male</option>
                <option value="2">Female</option>
                <option value="3">Other</option>
              </select>
            </div>

            <div className="input-group">
              <select
                name="usertype"
                 placeholder="Address"
                value={form.usertype}
                onChange={handleChange}
                required
              >
                <option value="">Select User Type</option>
                <option value="Admin">Admin</option>
                <option value="User">User</option>
              </select>
            </div>
          </div>

          <div className="input-group">
            <textarea
              name="address"
              placeholder="Address"
              rows="4"
              value={form.address}
              onChange={handleChange}
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Add User"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddUser;
