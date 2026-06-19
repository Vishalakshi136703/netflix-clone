import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./LoadingScreen.css";

function LoadingScreen() {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate("/signin");
        }, 2000);

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="loading">
            <h1>NETFLIX</h1>
        </div>
    );
}

export default LoadingScreen;