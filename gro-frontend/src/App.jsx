
import { Routes, Route } from "react-router-dom";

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
            <Route path="/AddUser" element={<AddUser />} />
            <Route path="/edit-user" element={<EditUser />} />
                 <Route path="/admin" element={<Admin />} />
                <Route path="/user" element={<User />} />
                <Route path="/view-posts" element={<ViewPosts />} />
                
        </Routes>
    );
}

export default App;