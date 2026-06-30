import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Unauthorized from "./pages/Unauthorized";

import Login from "./pages/Login";
import AddUser from "./pages/AddUser"; // Use the correct file name
import EditUser from "./pages/EditUser";
import Admin from "./pages/Admin";
import User from "./pages/User";
import ViewPosts from "./pages/ViewPosts";




function App() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/Login" element={<Login />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            <Route
                path="/AddUser"
                element={
                    <ProtectedRoute allowedRoles={["Admin"]}>
                        <AddUser />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/edit-user"
                element={
                    <ProtectedRoute allowedRoles={["Admin"]}>
                        <EditUser />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin"
                element={
                    <ProtectedRoute allowedRoles={["Admin"]}>
                        <Admin />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/user"
                element={
                    <ProtectedRoute allowedRoles={["Admin", "User"]}>
                        <User />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/view-posts"
                element={
                    <ProtectedRoute allowedRoles={["Admin", "User"]}>
                        <ViewPosts />
                    </ProtectedRoute>
                }
            />
        </Routes>
    );
}

export default App;