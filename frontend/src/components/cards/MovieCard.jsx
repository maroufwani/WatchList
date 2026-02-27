import { Link } from "react-router-dom";

function MovieCard({ movie }) {
    if (!movie) return null;

    const posterUrl = movie.poster_path 
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` 
        : "https://placehold.co/440x660?text=NO+POSTER";

    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";
    const year = movie.release_date ? movie.release_date.split("-")[0] : "";

    return (
        <Link to={`/movie/${movie.id}`} className="movie-item">
            <img src={posterUrl} alt={movie.title} loading="lazy" />
            <div className="movie-item-content">
                <div className="movie-item-title">{movie.title}</div>
                <div className="movie-infos">
                    <div className="movie-info">
                        <i className="bx bxs-star"></i>
                        <span>{rating}</span>
                    </div>
                    {year && (
                        <div className="movie-info">
                            <i className="bx bxs-calendar"></i>
                            <span>{year}</span>
                        </div>
                    )}
                </div>
            </div>
        </Link>
    );
}

export default MovieCard;
