import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "../css/MovieDetails.css";

function MovieDetails() {
    const { id } = useParams();

    const [movie, setMovie] = useState(null);

    useEffect(() => {
        async function fetchMovie() {
            const response = await fetch(
                `https://api.themoviedb.org/3/movie/${id}?api_key=24ea286e5768c326905a3b640801a23d&append_to_response=videos`
            );

            const data = await response.json();

            setMovie(data);
        }

        fetchMovie();
    }, [id]);

    if (!movie) {
        return <h2>Loading...</h2>;
    }

    const trailer = movie.videos.results.find(
        (video) =>
            video.type === "Trailer" &&
            video.site === "YouTube"
    );

    return (
        <div className="movie-details">

    <h1 className="movie-title">{movie.title}</h1>

    <div className="movie-details-top">

        <div className="movie-details-poster">
            <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
            />
        </div>

        <div className="movie-details-info">

            <div className="movie-meta">
                <span>⭐ {movie.vote_average}</span>
                <span>{movie.release_date}</span>
            </div>

            <p>{movie.overview}</p>

        </div>

    </div>
    <h1>Movie Trailer</h1>
     {trailer && (
                <div className="trailer-container">
                    <iframe
                        width="100%"
                        height="500"
                        src={`https://www.youtube.com/embed/${trailer.key}`}
                        title="Trailer"
                        frameBorder="0"
                        allowFullScreen
                    ></iframe>
                </div>
            )}

</div>
    );
}

export default MovieDetails;