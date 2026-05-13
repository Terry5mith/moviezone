import "../css/Favorites.css";
import { useMovieContext } from "../context/MovieContext";
import MovieCard from "../components/MovieCard";

function Favorites() {
    const { favorites } = useMovieContext();

    // Check if favorites array has movies
    if (favorites.length > 0) {
        return (
            <div className="favorites">
                <h2>Your Favorites</h2>

                <div className="movies-grid">
                    {favorites.map((movie) => (
                        <MovieCard
                            key={movie.id}
                            movie={movie}
                        />
                    ))}
                </div>
            </div>
        );
    }

    // Empty state
    return (
        <div className="favorites-empty">
            <h2>No Favorites Yet</h2>
            <p>Start adding movies to your favorites!</p>
        </div>
    );
}

export default Favorites;