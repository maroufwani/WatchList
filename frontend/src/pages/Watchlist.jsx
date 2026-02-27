import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import MovieCard from "../components/cards/MovieCard";

function Watchlist({ user }) {
    const [watchlist, setWatchlist] = useState([]);
    const [movieDetails, setMovieDetails] = useState({});
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('wishlist');
    const [error, setError] = useState(null);

    const fetchWatchlist = async () => {
        try {
            const res = await axios.get('http://localhost:5001/watchlist/list', { withCredentials: true });
            setWatchlist(res.data.items);
            const movieIds = [...new Set(res.data.items.map(item => item.movieId))];
            const details = {};
            await Promise.all(movieIds.map(async (id) => {
                try {
                    const movieRes = await fetch(`http://localhost:5001/app/movie-details/${id}`, {
                        method: 'GET',
                        credentials: 'include'
                    });
                    const data = await movieRes.json();
                    if (data.id) details[id] = data;
                } catch (err) {
                    console.log('Error fetching movie:', id, err);
                }
            }));
            setMovieDetails(details);
        } catch (err) {
            console.log(err);
            setError(err.message || 'Failed to fetch watchlist');
        } finally {
            setLoading(false);
        }
    };

    const removeItem = async (movieId, type) => {
        try {
            await axios.post('http://localhost:5001/watchlist/remove', { movieId, type }, { withCredentials: true });
            setWatchlist(prev => prev.filter(item => !(item.movieId === movieId && item.type === type)));
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchWatchlist();
    }, []);

    document.title = "My Watchlist";

    const filteredItems = watchlist.filter(item => item.type === activeTab);

    if (loading) {
        return <div className="container section text-center"><h4>Loading...</h4></div>;
    }
    if (error) {
        return <div className="container section text-center">
            <h4>{error}</h4>
            <button className="btn btn-primary" onClick={() => {
                setError(null);
                setLoading(true);
                fetchWatchlist();
            }}>Retry</button>
        </div>
    }

    return (
        <div className="container section">
            <h5 className="section-header">My Watchlist</h5>
            <div className="watchlist-tabs">
                <button className={`btn ${activeTab === 'wishlist' ? 'btn-primary' : ''}`}
                    onClick={() => setActiveTab('wishlist')}>
                    <i className='bx bxs-bookmark'></i> Wishlist
                </button>
                <button className={`btn ${activeTab === 'watched' ? 'btn-primary' : ''}`}
                    onClick={() => setActiveTab('watched')}>
                    <i className='bx bxs-check-circle'></i> Already Watched
                </button>
            </div>
            {filteredItems.length === 0 && (
                <div className="text-center" style={{ padding: '3rem 0' }}>
                    <h4 style={{ color: 'var(--text-gray)' }}>
                        {activeTab === 'wishlist' ? 'Your wishlist is empty' : 'No watched movies yet'}
                    </h4>
                    <p>Browse movies and add them to your list!</p>
                    <Link to="/" className="btn btn-primary">Browse Movies</Link>
                </div>
            )}
            <div className="movies-grid">
                {filteredItems.map(item => {
                    const movie = movieDetails[item.movieId];
                    if (!movie) return null;
                    return (
                        <div key={item._id} className="watchlist-item-wrapper">
                            <MovieCard movie={movie} />
                            <button className="btn btn-small watchlist-remove-btn"
                                onClick={() => removeItem(item.movieId, item.type)}>
                                <i className='bx bx-trash'></i> Remove
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default Watchlist;
