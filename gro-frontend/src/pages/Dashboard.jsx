import { useEffect, useState } from "react";
import { getstats,getrecentPosts,getrecentUsers,getWeeklyPosts } from "../services/dashboard/dashBoard";

import axios from "axios";
import "./Dashboard.css";

function Dashboard() {

    const [stats, setStats] = useState({
        totalUsers: 0,
        totalPosts: 0,
        activePosts: 0,
        inactivePosts: 0,
        todayPosts: 0,
        activeUsers: 0,
    });

    const [recentPosts, setRecentPosts] = useState([]);
    const [recentUsers, setRecentUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [weeklyPosts, setWeeklyPosts] = useState([]);


    // -------------------------------------------------------
    // Fetch Dashboard Data
    // -------------------------------------------------------
    // YOUR BACKEND NEEDS TO RETURN:
    //
    // GET /api/dashboard/stats
    // {
    //   totalUsers: 120,
    //   totalPosts: 56,
    //   activePosts: 50,
    //   inactivePosts: 6,
    //   todayPosts: 10,
    //   activeUsers: 80
    // }
    //
    // GET /api/dashboard/recent-posts
    // [
    //   { id: 1, title: "Hello", created_by: "USR001", created_at: "2025-01-01", status: 1 },
    //   ...
    // ]
    //
    // GET /api/dashboard/recent-users
    // [
    //   { id: 1, user_id: "USR001", fullname: "John Doe", email: "john@mail.com", active_status: 1, created_at: "2025-01-01" },
    //   ...
    // ]
    // -------------------------------------------------------

    const fetchDashboard = async () => {

        try {

            setLoading(true);

            // const token = sessionStorage.getItem("auth-token");

            // const headers = { "auth-token": token };

           const statsRes =await getstats();
            const postsRes =await getrecentPosts();
            const usersRes =await getrecentUsers();
            const weeklyRes = await getWeeklyPosts();
            
            setWeeklyPosts(weeklyRes.data.data);
            
            
            // console.assert.log(statsRes);
           // const statsRes = await axios.get("/api/dashboard/stats", { headers });
            setStats(statsRes.data.data);

         // const postsRes = await axios.get("/api/dashboard/recent-posts", { headers });
            setRecentPosts(postsRes.data.data || postsRes.data || []);

          //  const usersRes = await axios.get("/api/dashboard/recent-users", { headers });
            setRecentUsers(usersRes.data.data || usersRes.data || []);

        } catch (err) {

            console.log(err);
            setError("Failed to load dashboard data.");

        } finally {

            setLoading(false);

        }

    };  //hardcoded



//     try {

//         setLoading(true);

//         setStats({
//             totalUsers: 120,
//             totalPosts: 56,
//             activePosts: 50,
//             inactivePosts: 6,
//             todayPosts: 10,
//             activeUsers: 80,
//         });

//         setRecentPosts([
//             { id: 1, title: "First Post", created_by: "USR001", created_at: "2025-01-15", status: 1 },
//             { id: 2, title: "Second Post", created_by: "USR002", created_at: "2025-02-20", status: 1 },
//             { id: 3, title: "Third Post", created_by: "USR001", created_at: "2025-03-10", status: 0 },
//             { id: 4, title: "Fourth Post", created_by: "USR003", created_at: "2025-04-05", status: 1 },
//             { id: 5, title: "Fifth Post", created_by: "USR002", created_at: "2025-05-18", status: 1 },
//         ]);

//         setRecentUsers([
//             { id: 1, user_id: "USR001", fullname: "John Doe", email: "john@mail.com", active_status: 1 },
//             { id: 2, user_id: "USR002", fullname: "Jane Smith", email: "jane@mail.com", active_status: 1 },
//             { id: 3, user_id: "USR003", fullname: "Mike Ross", email: "mike@mail.com", active_status: 0 },
//             { id: 4, user_id: "USR004", fullname: "Sara Lee", email: "sara@mail.com", active_status: 1 },
//             { id: 5, user_id: "USR005", fullname: "Tom Hardy", email: "tom@mail.com", active_status: 0 },
//         ]);

//     } catch (err) {

//         console.log(err);
//         setError("Failed to load dashboard data.");

//     } finally {
  const getWeeklyPostCounts = () => {

    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    const counts = Array(7).fill(0);

    weeklyPosts.forEach((item) => {
        const index = days.indexOf(item.day);
        if (index !== -1) {
            counts[index] = parseInt(item.count);
        }
    });

    const max = Math.max(...counts, 1);

    return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day, i) => ({
        day,
        count: counts[i],
        height: Math.round((counts[i] / max) * 100),
    }));

};

const weeklyData = getWeeklyPostCounts();
//         setLoading(false);

//     }

// };



    useEffect(() => {
        fetchDashboard();
    }, []);



    // const getMonthlyPostCounts = () => {

    //     const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
    //                     "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    //     const counts = Array(12).fill(0);

    //     recentPosts.forEach((post) => {
    //         const monthIndex = new Date(post.created_at).getMonth();
    //         counts[monthIndex]++;
    //     });

    //     const max = Math.max(...counts, 1);

    //     return months.map((month, i) => ({
    //         month,
    //         count: counts[i],
    //         height: Math.round((counts[i] / max) * 100),
    //     }));

    // };
  


    // const monthlyData = getMonthlyPostCounts();

    if (loading) {
        return (
            <div className="dash-loading">
                <p>Loading dashboard...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="dash-error">
                <p>{error}</p>
            </div>
        );
    }

    return (

        <div className="dash-page">

            {/* ---- Stats Cards ---- */}

            <div className="dash-cards">

                <div className="dash-card">
                    <div className="dash-card-icon" style={{ background: "#4f46e5" }}>👥</div>
                    <div>
                        <h3>{stats.totalUsers}</h3>
                        <p>Total Users</p>
                    </div>
                </div>

                <div className="dash-card">
                    <div className="dash-card-icon" style={{ background: "#7c3aed" }}>📝</div>
                    <div>
                        <h3>{stats.totalPosts}</h3>
                        <p>Total Posts</p>
                    </div>
                </div>

                <div className="dash-card">
                    <div className="dash-card-icon" style={{ background: "#059669" }}>✅</div>
                    <div>
                        <h3>{stats.activePosts}</h3>
                        <p>Active Posts</p>
                    </div>
                </div>

                <div className="dash-card">
                    <div className="dash-card-icon" style={{ background: "#dc2626" }}>🚫</div>
                    <div>
                        <h3>{stats.inactivePosts}</h3>
                        <p>Inactive Posts</p>
                    </div>
                </div>

                <div className="dash-card">
                    <div className="dash-card-icon" style={{ background: "#d97706" }}>📅</div>
                    <div>
                        <h3>{stats.todayPosts}</h3>
                        <p>Today's Posts</p>
                    </div>
                </div>

                <div className="dash-card">
                    <div className="dash-card-icon" style={{ background: "#0891b2" }}>🟢</div>
                    <div>
                        <h3>{stats.activeUsers}</h3>
                        <p>Active Users</p>
                    </div>
                </div>

            </div>

            {/* ---- Charts Row ---- */}

            <div className="dash-charts-row">

                {/* Bar Chart — Posts Per Month */}

                <div className="dash-chart-box">

    <h3>Posts This Week</h3>

    <div className="bar-chart">
        {weeklyData.map((item, i) => (
            <div className="bar-item" key={i}>
                <div className="bar-fill-wrap">
                    <div
                        className="bar-fill"
                        style={{ height: item.height + "%" }}
                    >
                        <span className="bar-count">{item.count}</span>
                    </div>
                </div>
                <span className="bar-label">{item.day}</span>
            </div>
        ))}
    </div>

</div>

                {/* <div className="dash-chart-box">

                    <h3>Posts Per Month</h3>

                    <div className="bar-chart">
                        {monthlyData.map((item, i) => (
                            <div className="bar-item" key={i}>
                                <div className="bar-fill-wrap">
                                    <div
                                        className="bar-fill"
                                        style={{ height: item.height + "%" }}
                                    >
                                        <span className="bar-count">{item.count}</span>
                                    </div>
                                </div>
                                <span className="bar-label">{item.month}</span>
                            </div>
                        ))}
                    </div>

                </div> */}

                {/* Donut Chart — Post Status */}

                <div className="dash-chart-box donut-box">

                    <h3>Post Status</h3>

                    {/* CSS Donut using conic-gradient */}

                    <div
                        className="donut"
                        style={{
                            background: `conic-gradient(
                                #4f46e5 0% ${stats.totalPosts > 0 ? Math.round((stats.activePosts / stats.totalPosts) * 100) : 0}%,
                                #dc2626 ${stats.totalPosts > 0 ? Math.round((stats.activePosts / stats.totalPosts) * 100) : 0}% 100%
                            )`
                        }}
                    >
                        <div className="donut-hole">
                            <span>{stats.totalPosts}</span>
                            <small>Total</small>
                        </div>
                    </div>

                    <div className="donut-legend">
                        <div className="legend-item">
                            <span className="legend-dot" style={{ background: "#4f46e5" }}></span>
                            Active ({stats.activePosts})
                        </div>
                        <div className="legend-item">
                            <span className="legend-dot" style={{ background: "#dc2626" }}></span>
                            Inactive ({stats.inactivePosts})
                        </div>
                    </div>

                </div>

                {/* Donut Chart — User Status */}

                <div className="dash-chart-box donut-box">

                    <h3>User Status</h3>

                    <div
                        className="donut"
                        style={{
                            background: `conic-gradient(
                                #059669 0% ${stats.totalUsers > 0 ? Math.round((stats.activeUsers / stats.totalUsers) * 100) : 0}%,
                                #9ca3af ${stats.totalUsers > 0 ? Math.round((stats.activeUsers / stats.totalUsers) * 100) : 0}% 100%
                            )`
                        }}
                    >
                        <div className="donut-hole">
                            <span>{stats.totalUsers}</span>
                            <small>Total</small>
                        </div>
                    </div>

                    <div className="donut-legend">
                        <div className="legend-item">
                            <span className="legend-dot" style={{ background: "#059669" }}></span>
                            Active ({stats.activeUsers})
                        </div>
                        <div className="legend-item">
                            <span className="legend-dot" style={{ background: "#9ca3af" }}></span>
                            Inactive ({stats.totalUsers - stats.activeUsers})
                        </div>
                    </div>

                </div>

            </div>

            {/* ---- Recent Posts Table ---- */}

            <div className="dash-table-box">

                <h3>Recent Posts</h3>

                <table>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Title</th>
                            <th>Created By</th>
                            <th>Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentPosts.length === 0 ? (
                            <tr>
                                <td colSpan="5" style={{ textAlign: "center", color: "#888" }}>
                                    No posts found
                                </td>
                            </tr>
                        ) : (
                            recentPosts.slice(0, 5).map((post, index) => (
                                <tr key={post.id}>
                                    <td>{index + 1}</td>
                                    <td>{post.title}</td>
                                    <td>{post.created_by}</td>
                                    <td>{new Date(post.created_at).toLocaleDateString()}</td>
                                    <td>
                                        <span className={post.status === 1 ? "badge-active" : "badge-inactive"}>
                                            {post.status === 1 ? "Active" : "Inactive"}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>

            </div>

            {/* ---- Recent Users Table ---- */}

            <div className="dash-table-box">

                <h3>Recent Users</h3>

                <table>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>User ID</th>
                            <th>Full Name</th>
                            <th>Email</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {recentUsers.length === 0 ? (
                            <tr>
                                <td colSpan="5" style={{ textAlign: "center", color: "#888" }}>
                                    No users found
                                </td>
                            </tr>
                        ) : (
                            recentUsers.slice(0, 5).map((user, index) => (
                                <tr key={user.id}>
                                    <td>{index + 1}</td>
                                    <td>{user.user_id}</td>
                                    <td>{user.fullname}</td>
                                    <td>{user.email}</td>
                                    <td>
                                        <span className={user.active_status === 1 ? "badge-active" : "badge-inactive"}>
                                            {user.active_status === 1 ? "Active" : "Inactive"}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>

            </div>

        </div>

    );

}

export default Dashboard;
