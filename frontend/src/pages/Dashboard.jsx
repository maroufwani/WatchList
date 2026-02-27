import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MovieCard from "../components/cards/MovieCard"

function Dashboard({ user }) {
    const [popularMovies, setPopularMovies] = useState([]);
    const [topRatedMovies, setTopRatedMovies] = useState([]);
    const [upcomingMovies, setUpcomingMovies] = useState([]);
    const [loading, setLoading] = useState({
        pMovies: true,
        trMovies: true,
        uMovies: true
    });
    const [error, setError] = useState({});
    const fetchPopularMovies = async () => {
        try {
            let body = { type: 'popular', page: 1 };
            let res = await axios.post('http://localhost:5001/app/movies-list', body);
            const pMovies = res.data;
            setPopularMovies(pMovies.results);
        } catch (err) {
            setError(prev => ({ ...prev, pMovies: err.message }));
        } finally {
            setLoading(prev => ({ ...prev, pMovies: false }));
        }
    };
    const fetchTopRatedMovies = async () => {
        try {
            const body = { type: 'top_rated', page: 1 };
            const res = await axios.post('http://localhost:5001/app/movies-list', body);
            const trMovies = res.data;

            setTopRatedMovies(trMovies.results);
        } catch (err) {
            setError(prev => ({ ...prev, trMovies: err.message }));
        } finally {
            setLoading(prev => ({ ...prev, trMovies: false }));
        }
    };
    const fetchUpcomingMovies = async () => {
        try {
            const body = { type: 'upcoming', page: 1 };
            const res = await axios.post('http://localhost:5001/app/movies-list', body);
            const uMovies = res.data;
            setUpcomingMovies(uMovies.results);
        } catch (err) {
            setError(prev => ({ ...prev, uMovies: err.message }));
        } finally {
            setLoading(prev => ({ ...prev, uMovies: false }));
        }
    };
    useEffect(() => {
        fetchPopularMovies();
        fetchTopRatedMovies();
        fetchUpcomingMovies();
    }, []);
    return (
        <div className="container section">
            {user && (
                <div className="text-center mb-3">
                    <h4>Welcome, {user.name}!</h4>
                </div>)}

            <h5 className="section-header">Popular Movies</h5>
                {loading.pMovies && (<div className="container section text-center"><h4>Loading...</h4></div>)}
                {(error.pMovies && popularMovies.length===0) && (
                    <div className="container section text-center">
                        <h4>{error.pMovies}</h4><br />
                        <button className="btn btn-primary" onClick={() => {
                            setError(prev => ({ ...prev, pMovies: null }));
                            setLoading(prev => ({ ...prev, pMovies: true }));
                            fetchPopularMovies();
                        }}>
                            Retry
                        </button>
                    </div>
                )}
            <div className="movies-grid">
                {popularMovies.map(movie => (<MovieCard key={movie.id} movie={movie} />))}
            </div>
            <h5 className="section-header">Top Rated Movies</h5>
                {loading.trMovies && (<div className="container section text-center"><h4>Loading...</h4></div>)}
                {(error.trMovies &&topRatedMovies.length===0) && (
                    <div className="container section text-center">
                        <h4>{error.trMovies}</h4><br />
                        <button className="btn btn-primary" onClick={() => {
                            setError(prev => ({ ...prev, trMovies: null }));
                            setLoading(prev => ({ ...prev, trMovies: true }));
                            fetchTopRatedMovies();
                        }}>
                            Retry
                        </button>
                    </div>
                )}
            <div className="movies-grid">
                {topRatedMovies.map(movie => (<MovieCard key={movie.id} movie={movie} />))}
            </div>
            <h5 className="section-header">Upcoming Movies</h5>
                {loading.uMovies && (<div className="container section text-center"><h4>Loading...</h4></div>)}
                {(error.uMovies && upcomingMovies.length===0) && (
                    <div className="container section text-center">
                        <h4>{error.uMovies}</h4><br />
                        <button className="btn btn-primary" onClick={() => {
                            setError(prev => ({ ...prev, uMovies: null }));
                            setLoading(prev => ({ ...prev, uMovies: true }));
                            fetchUpcomingMovies();
                        }}>
                            Retry
                        </button>
                    </div>
                )}
            <div className="movies-grid">
                {upcomingMovies.map(movie => (<MovieCard key={movie.id} movie={movie} />))}
            </div>
        </div>
    );
}

export default Dashboard;