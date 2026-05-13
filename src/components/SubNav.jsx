// SubNav.jsx
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../css/SubNav.css";

const genres = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 18, name: "Drama" },
  { id: 27, name: "Horror" },
  { id: 878, name: "Sci-Fi" },
  { id: 53, name: "Thriller" },
];

export default function SubNav({ onMoviesFetched }) {
  const [active, setActive] = useState("latest");

  const navigate = useNavigate();
  const location = useLocation();

  const API_KEY = "24ea286e5768c326905a3b640801a23d";

  // Navigate home first if not already there
  const goHomeIfNeeded = () => {
    if (location.pathname !== "/") {
      navigate("/");
    }
  };

  // Fetch latest movies
  const fetchLatest = async () => {
    setActive("latest");

    goHomeIfNeeded();

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}`
      );

      const data = await response.json();

      onMoviesFetched(data.results);
    } catch (error) {
      console.error("Error fetching latest movies:", error);
    }
  };

  // Auto load latest movies on page load
  useEffect(() => {
    fetchLatest();
  }, []);

  // Fetch movies by genre
  const fetchByGenre = async (genreId, genreName) => {
    setActive(genreName);

    goHomeIfNeeded();

    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`
      );

      const data = await response.json();

      onMoviesFetched(data.results);
    } catch (error) {
      console.error("Error fetching genre movies:", error);
    }
  };

  return (
    <div className="subnav">
      {/* Latest Button */}
      <button
        className={active === "latest" ? "active" : ""}
        onClick={fetchLatest}
      >
        Latest
      </button>

      {/* Genre Buttons */}
      {genres.map((genre) => (
        <button
          key={genre.id}
          className={active === genre.name ? "active" : ""}
          onClick={() => fetchByGenre(genre.id, genre.name)}
        >
          {genre.name}
        </button>
      ))}
    </div>
  );
}