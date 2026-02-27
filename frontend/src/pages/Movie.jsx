import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import CastCard from "../components/cards/CastCard"
import MovieCard from "../components/cards/MovieCard";
import ReviewCard from "../components/cards/ReviewCard";

function Movie() {
  const [movieDetails, setMovieDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [watchlistStatus, setWatchlistStatus] = useState({ wishlist: false, watched: false });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { movieId } = useParams();
  const fetchMovieDetails = async () => {
    try {
      const res = await fetch(`http://localhost:5001/app/movie-details/${movieId}`, {
        method: 'GET',
        credentials: 'include'
      });
      const data = await res.json();
      if (res.status === 500) throw new Error('Internal Server Error')
      if (data.status_code === 34) throw new Error('Movie not found');
      console.log("Data: ", data);
      setMovieDetails(data);
    } catch (err) {
      console.log('Error fetching movie details:', err);
      setError(err.message || "Failed to fetch movie details");
    } finally {
      setLoading(false);
    }
  };
  const fetchWatchlistStatus = async () => {
    try {
      const res = await fetch(`http://localhost:5001/watchlist/status/${movieId}`, {
        method: 'GET',
        credentials: 'include'
      });
      if (res.ok) {
        const data = await res.json();
        setWatchlistStatus(data);
        setIsLoggedIn(true);
      }
    } catch (err) {
      console.log('Not logged in or error fetching status');
    }
  };
  const toggleWatchlist = async (type) => {
    try {
      const isActive = type === 'wishlist' ? watchlistStatus.wishlist : watchlistStatus.watched;
      const url = isActive ? 'http://localhost:5001/watchlist/remove' : 'http://localhost:5001/watchlist/add';
      await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ movieId, type })
      });
      setWatchlistStatus(prev => ({ ...prev, [type]: !isActive }));
    } catch (err) {
      console.log('Error toggling watchlist:', err);
    }
  };
  useEffect(() => {
    fetchMovieDetails();
    fetchWatchlistStatus();
  }, [movieId]);
  if (loading) {
    return <div className="section text-center"><h4>Loading...</h4></div>;
  }
  if (error) {
    return <div className="section text-center">
      <h4>{error}</h4>
      <button className="btn btn-primary" onClick={() => {
        setError(null);
        setLoading(true);
        fetchMovieDetails();
      }}>Retry</button>
    </div>
  }
  movieDetails ? document.title = movieDetails.title : "Movie Page";
  if (movieDetails.title) return (
    <>
      <div className="section card">
        <img
          src={`https://image.tmdb.org/t/p/original${movieDetails.backdrop_path}`}
          className="backdrop-image"
        />
        <div className="card-details mt-9">
          <div className="movie-header-box">
            <img
              src={`https://image.tmdb.org/t/p/w500${movieDetails.poster_path}`}
              className="movie-poster-img"
              alt={movieDetails.title}
            />

            <div className="movie-info-col">
              <h2 className="card-title">
                {movieDetails.title} <span style={{ fontWeight: 300 }}>({new Date(movieDetails.release_date).getFullYear()})</span>
              </h2>
              <div className="movie-infos">
                <div className="movie-info">
                  <i className="bx bxs-star"></i>
                  <span>{movieDetails?.vote_average}</span>
                </div>
                {movieDetails.release_date && (
                  <div className="movie-info">
                    <i className="bx bxs-calendar"></i>
                    <span>{new Date(movieDetails.release_date).toLocaleDateString()}</span>
                  </div>
                )}
                {movieDetails.runtime && (
                  <div className="movie-info">
                    <i className="bx bxs-time"></i>
                    <span>{Math.floor(movieDetails.runtime / 60)}h {movieDetails.runtime % 60}m</span>
                  </div>
                )}
              </div>
              {movieDetails.tagline && (<p className="card-text"><b>Tagline:</b> <i>{movieDetails.tagline}</i></p>)}

              <h4 className="mt-3">Overview</h4>
              <p className="card-text">{movieDetails.overview}</p>

              {isLoggedIn && (
                <div className="watchlist-actions mt-3">
                  <button className={`btn ${watchlistStatus.wishlist ? 'btn-primary' : ''}`}
                    onClick={() => toggleWatchlist('wishlist')}>
                    <i className={`bx ${watchlistStatus.wishlist ? 'bxs-bookmark' : 'bx-bookmark'}`}></i>
                    {watchlistStatus.wishlist ? 'In Wishlist' : 'Add to Wishlist'}
                  </button>
                  <button className={`btn ${watchlistStatus.watched ? 'btn-primary' : ''}`}
                    onClick={() => toggleWatchlist('watched')}>
                    <i className={`bx ${watchlistStatus.watched ? 'bxs-check-circle' : 'bx-check-circle'}`}></i>
                    {watchlistStatus.watched ? 'Watched' : 'Mark as Watched'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="container section">
        <h2>Top Cast</h2>
        <div className="cast-list">
          {movieDetails.credits.cast.slice(0, 10).map(cast => (
            <CastCard cast={cast} key={cast.id} />
          ))}
        </div>
      </div>
      <div className="container section">
        <h2>Similar Movies</h2>
        <div className="movies-grid">
          {movieDetails.similar.results.slice(0, 7).map(movie => (<MovieCard key={movie.id} movie={movie} />))}
        </div>
      </div>
      <div className="container section">
        <h2>Reviews</h2>
        <div className="doc-section">
          {movieDetails.reviews.results.slice(0, 5).map(review => (<ReviewCard key={review.id} review={review} />))}
          <Link className="btn" to={`/movie/${movieId}/reviews/1`}>View All</Link>
        </div>
      </div>
    </>
  )
}
export default Movie;