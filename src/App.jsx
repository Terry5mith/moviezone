import "./css/App.css";
import Favorites from "./pages/Favorites";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import { MovieProvider } from "./context/MovieContext";
import MovieDetails from "./pages/MovieDetails";
import SubNav from "./components/SubNav";
import { useState } from "react";

function App() {

    // ADD THIS
    const [movies, setMovies] = useState([]);

    return (
        <MovieProvider>
            <NavBar />

            <SubNav onMoviesFetched={setMovies} />

            <main className="main-content">
                <Routes>
                    <Route
                        path="/"
                        element={
                            <Home
                                movies={movies}
                                setMovies={setMovies}
                            />
                        }
                    />

                    <Route
                        path="/favorites"
                        element={<Favorites />}
                    />

                    <Route
                        path="/movie/:id"
                        element={<MovieDetails />}
                    />
                </Routes>
            </main>
        </MovieProvider>
    );
}

export default App;