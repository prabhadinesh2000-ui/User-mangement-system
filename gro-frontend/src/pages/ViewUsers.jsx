// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { viewUser, deleteUser } from "../services/user/userService";

// import "./User.css";

// function ViewUsers() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const navigate = useNavigate();

//   useEffect(() => {
//     loadUsers();
//   }, []);

//   const loadUsers = async () => {
//     try {
//       const data = await viewUser();
//       console.log("%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%")
//       setUsers(data);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this user?")) return;

//     try {
//       await deleteUser(id);

//       alert("User Deleted");

//       loadUsers();

//     } catch (err) {
//       console.log(err);
//     }
//   };

//   return (
//     <div className="login-container">

//       <div className="view-card">

//         {/* <div className="table-header">

//           <h2>User List</h2>

//           <button
//             className="add-btn"
//             onClick={() => navigate("/AddUser")}
//           >
//             + Add User
//           </button>

//         </div> */}
//         <div className="table-header">
//     <h3>User Management</h3>

//     <div className="table-actions">

//         <input
//             type="text"
//             className="search-box"
//             placeholder="Search user..."
//         />

//         <button
//             className="add-btn"
//             onClick={() => navigate("/AddUser")}
//         >
//             + Add User
//         </button>

//     </div>

// </div>

//         {loading ? (

//           <h3>Loading...</h3>

//         ) : (

//           <table>

//             <thead>

//               <tr>

//                 <th>User Id</th>

//                 <th>Name</th>

//                 <th>Email</th>

//                 <th>Phone</th>

//                 <th>Gender</th>

//                 <th>User Type</th>

//                 <th>Actions</th>

//               </tr>
 
//             </thead>

//             <tbody>

//               {users.map((user) => (

//                 <tr key={user.id}>

//                   <td>{user.user_id}</td>

//                   <td>{user.fullname}</td>

//                   <td>{user.email}</td>

//                   <td>{user.phone}</td>

//                   <td>
//                     {user.gender == 1
//                       ? "Male"
//                       : user.gender == 2
//                       ? "Female"
//                       : "Other"}
//                   </td>

//                   <td>{user.usertype}</td>

//                   <td>

//                     <button
//                       className="edit-btn"
//                       onClick={() =>
//                         navigate("/edit-user", {
//                           state: user,
//                         })
//                       }
//                     >
//                       Edit
//                     </button>

//                     <button
//                       className="delete-btn"
//                       onClick={() =>
//                         handleDelete(user.id)
//                       }
//                     >
//                       Delete
//                     </button>

//                   </td>

//                 </tr>

//               ))}

//             </tbody>

//           </table>

//         )}

//       </div>

//     </div>
//   );
// }

// export default ViewUsers;


import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { viewUser, deleteUser } from "../services/user/userService";

import "./User.css";
import "./ViewUsers.css";

function ViewUsers({setActivePage, setSelectedUser}) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
 const [showPopup, setShowPopup] = useState(false);
const [popupMessage, setPopupMessage] = useState("");

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("fullname");

  const navigate = useNavigate();

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await viewUser();
      setUsers(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (user_id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await deleteUser({ user_id });

     setPopupMessage("✅ User deleted successfully");
      setShowPopup(true);

      setTimeout(() => {
          setShowPopup(false);
      }, 2000);



      loadUsers();
    } catch (err) {
      console.log(err);
    }
  };

  const filteredUsers = useMemo(() => {
    return users
      .filter((user) => {
        const value = search.toLowerCase();

        return (
          user.user_id?.toLowerCase().includes(value) ||
          user.fullname?.toLowerCase().includes(value) ||
          user.email?.toLowerCase().includes(value) ||
          user.phone?.toLowerCase().includes(value) ||
          user.usertype?.toLowerCase().includes(value)
        );
      })
      .sort((a, b) =>
        String(a[sortBy] || "").localeCompare(String(b[sortBy] || ""))
      );
  }, [users, search, sortBy]);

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
      <div className="view-card">

        <div className="table-header">

          <h3>Users</h3>

          <div className="table-actions">

            <input
              type="text"
              className="search-box"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              className="sort-box"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="fullname">Sort by Name</option>
              <option value="email">Sort by Email</option>
              <option value="user_id">Sort by User ID</option>
              <option value="usertype">Sort by User Type</option>
            </select>

            {/* <button
              className="add-btn"
              onClick={() => navigate("/AddUser")}
            >
              + Add User
            </button> */}

          </div>

        </div>

        {loading ? (
          <h3 style={{ textAlign: "center" }}>Loading...</h3>
        ) : (

          <div className="table-container">

            <table className="user-table">

              <thead>

                <tr>

                  <th>User ID</th>

                  <th>Name</th>

                  <th>Email</th>

                  <th>Phone</th>

                  <th>Gender</th>

                  <th>User Type</th>

                  <th>Actions</th>

                </tr>

              </thead>

              <tbody>

                {filteredUsers.length > 0 ? (

                  filteredUsers.map((user) => (

                    <tr key={user.id}>

                      <td>{user.user_id}</td>

                      <td>{user.fullname}</td>

                      <td>{user.email}</td>

                      <td>{user.phone || "-"}</td>

                      <td>
                        {user.gender == 1
                          ? "Male"
                          : user.gender == 2
                          ? "Female"
                          : "Other"}
                      </td>

                      <td>{user.usertype}</td>

                      <td>

                        <div className="action-buttons">

                          {/* <button
                            className="edit-btn"
                           onClick={() => {
                                  setSelectedUser(user);
                                  setActivePage("edituser");
                                }}
                          >
                            Edit
                          </button> */}
                         {user.active_status == 0 && (
                            <button
                              className="edit-btn"
                              onClick={() => {
                                setSelectedUser(user);
                                setActivePage("edituser");
                              }}
                            >
                              Edit
                            </button>
                          )}

                        {user.active_status == 1 ? (
                      <button
                        className="delete-btn disabled-btn"
                        disabled
                      >
                        Deleted
                      </button>
                    ) : (
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(user.user_id)}
                      >
                        Delete
                      </button>
                        )}

                        </div>

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>

                    <td colSpan="7" className="no-data">

                      No Users Found

                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default ViewUsers;