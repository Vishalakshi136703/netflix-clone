import { useNavigate } from "react-router-dom";
import "./Row.css";

function Row({ title, movies }) {

    const navigate = useNavigate();

    const handleClick = (movie) => {

        navigate("/trailer", {
            state: {
                title: movie.title,
                trailer: movie.trailer,
                from: window.location.pathname,
            },
        });

    };

    return (
        <div className="row">

            <h2>{title}</h2>

            <div className="posters">

                {movies.map((movie, index) => (
                    <img
                        key={index}
                        src={movie.image}
                        alt={movie.title}
                        className="poster"
                        onError={(e) => {
                            e.target.src =
                                "https://via.placeholder.com/300x450?text=No+Image";
                        }}
                        onClick={() => handleClick(movie)}
                    />
                ))}

            </div>

        </div>
    );
}

export default Row;