import { useLocation, useNavigate } from "react-router-dom";
import YouTube from "react-youtube";

function TrailerPage() {

    const location = useLocation();
    const navigate = useNavigate();

    const title = location.state?.title;
    const trailer = location.state?.trailer;

    const opts = {
        width: "700",
        height: "500",
        playerVars: {
            autoplay: 1,
        },
    };

    return (
        <div
            style={{
                background: "#000",
                minHeight: "100vh",
                color: "white",
            }}
        >

            <button
                onClick={() => navigate(location.state?.from || "/")}
                style={{
                    margin: "20px",
                    padding: "10px 20px",
                    background: "red",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                }}
            >
                ← Back
            </button>

            <h1
                style={{
                    textAlign: "center",
                }}
            >
                {title}
            </h1>

            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "20px",
                }}
            >
                <YouTube
                    videoId={trailer}
                    opts={opts}
                />
            </div>

        </div>
    );
}

export default TrailerPage;