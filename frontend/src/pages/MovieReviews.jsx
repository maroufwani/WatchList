import { useParams, Link } from "react-router-dom";
import ReviewCard from "../components/cards/ReviewCard";
import { useEffect, useState } from "react";
import axios from "axios";
function MovieReviews() {
    const { movieId, page } = useParams();
    const [reviews, setReviews] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const fetchMovieReviews = async () => {
        try {
            let body = { movieId: movieId, page: page || 1 };
            let res = await axios.post('http://localhost:5001/app/movie-reviews', body);
            const review = res.data;
            setReviews(review);
            console.log(review.results)
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchMovieReviews();
    }, [movieId, page])
    if (loading) {
        return <div className="section text-center"><h4>Loading...</h4></div>;
    }
    if (error) {
        return <div className="section text-center">
            <h4>{error}</h4>
            <button className="btn btn-primary" onClick={() => {
                setError(null);
                setLoading(true);
                fetchMovieReviews();
            }}>Retry</button>
        </div>
    }
    if (reviews.results) return (
        <div className="section">
            <Link to={`/movie/${movieId}`} className="btn">Go Back</Link>
        <div className="doc-section">
            {reviews.results.map(review => (<ReviewCard key={review.id} review={review} />))}
        </div>
        </div>
    )
}
export default MovieReviews;