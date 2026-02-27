import { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import axios from "axios";
import MovieCard from "../components/cards/MovieCard";
import Pagination from "../components/cards/Pagination";

function Search() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [query, setQuery] = useState(searchParams.get('query') || '');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [searchRes, setSearchRes] = useState({});
    const [pages, setPages] = useState(0);
    const page = parseInt(searchParams.get('page')) || 1;

    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        navigate(`/search?query=${encodeURIComponent(query)}`)

    }
    const handleSearch = async () => {
        setLoading(true);
        setSearchResults([]);
        setSearchRes({});
        try {
            const body = { query: searchParams.get('query'), page: page };
            const res = await axios.post('http://localhost:5001/app/search-movies', body);
            const results = res.data;
            console.log(results);
            setSearchRes(results);
            setSearchResults(results.results);
            setPages(results.total_pages);
            console.log(pages[0]);
        } catch (err) {
            setError("Something Went Wrong");
            console.log(err);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        const q = searchParams.get('query');
        if (!q || !q.trim()) {
            setSearchResults([]);
            setLoading(false);
            return;
        }
        handleSearch();
    }, [searchParams]);

    return (<div className="container section" style={{minHeight:'90vh'}}>
        <form className="search-form" onSubmit={handleSubmit}>
            <div className="search-group">
                <input type="text" className="form-control" placeholder="Type to search..." value={query} onChange={(e) => setQuery(e.target.value)} />
                <button className="btn btn-primary">
                    <i className="bx bx-search"></i> Search
                </button>
            </div>
        </form>
        {(searchParams.get('query') && searchRes.total_results) ? (<h2>{`${searchRes.total_results} Results for '${searchParams.get('query')}'`}</h2>) : null}

        {loading && (<div className="container section text-center"><h4>Loading...</h4></div>)}
        {(error && searchResults.length === 0) && (
            <div className="container section text-center">
                <h4>{error}</h4><br />
                <button className="btn btn-primary" onClick={() => {
                    setError(null);
                    setLoading(true);
                    handleSearch();
                }}>
                    Retry
                </button>
            </div>
        )}
        <div className="movies-grid">
            {searchResults.map(movie => (<MovieCard key={movie.id} movie={movie} />))}
        </div>
        {(searchRes.total_pages > 1) && (
                <Pagination page={page} pages={pages} query={searchParams.get('query')} curPage={searchRes.page}/>
            // <div className="pagination">
            //     {(page && page > 3) ? (<><Link to={`/search?query=${searchParams.get('query')}&page=${1}`} className="pagination-item">1</Link></>) : null}
            //     {(page && page>4)? (<span className="pagination-item">...</span>):null}
            //     {Array.from({ length: len }).map((n, i) => {
            //         const pag = start + i
            //             return (<Link to={`/search?query=${searchParams.get('query')}&page=${pag}`} className={`pagination-item ${(searchRes.page == pag) && (`active`)}`}>{pag}</Link>
            //             )
            //     })}
            //     {(page && page<pages-3)? (<span className="pagination-item">...</span>):null}
            //     {(page && page < pages-2 ) ? (<Link to={`/search?query=${searchParams.get('query')}&page=${pages}`} className="pagination-item">{pages}</Link>):null}
            // </div>
        )}
    </div>)
}

export default Search;