import { useNavigate } from "react-router-dom";
import "./Unauthorized.css";

function Unauthorized() {
    const navigate = useNavigate();

    return (
        <div className="unauthorized-container">
            <div className="unauthorized-card">
                <div className="unauthorized-icon">🚫</div>
                <h1>Access Denied</h1>
                <p>You don't have permission to view this page.</p>
                <button onClick={() => navigate(-1)}>Go Back</button>
            </div>
        </div>
    );
}

export default Unauthorized;