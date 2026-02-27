const { auth } = require("google-auth-library");

const appController = {
    moviesList: (req, res) => {
        const { type, page = 1 } = req.body;
        const options = {
            method: 'GET',
            url: `https://api.themoviedb.org/3/movie/${type}?language=en-US&page=${page}`,
            headers: {
                accept: 'application/json',
                Authorization: 'Bearer ' + process.env.TMDB_API_KEY
            }
        };
        fetch(options.url, options)
            .then(res => res.json())
            .then(json => { return res.status(200).json(json) })
            .catch(err => { console.log(err); return res.status(500).json({ message: `Error while fetching ${type} movies` }) });
    },
    movieDetails: (req, res) => {
        const { movieId } = req.params;
        const options = {
            method: 'GET',
            url: `https://api.themoviedb.org/3/movie/${movieId}?language=en-US&append_to_response=credits,keywords,recommendations,reviews,similar,videos,watch/providers`,
            headers: {
                accept: 'application/json',
                authorization: 'Bearer ' + process.env.TMDB_API_KEY
            }
        };
        fetch(options.url, options)
            .then(res => res.json())
            .then(json => { return res.status(200).json(json) })
            .catch(err => { console.log(err); return res.status(500).json({ message: `Error while fetching movie details` }) });

    },
    movieReviews: (req, res) => {
        const { movieId, page = 1 } = req.body;
        const options = {
            method: 'GET',
            url : `https://api.themoviedb.org/3/movie/${movieId}/reviews?language=en-US&page=${page}&append_to_response`,
            headers: {
                accept: 'application/json',
                authorization: 'Bearer ' + process.env.TMDB_API_KEY
            }
        };

        fetch(options.url, options)
            .then(res => res.json())
            .then(json => res.status(200).json(json))
            .catch(err => { console.log(err); return res.status(500).json({ message: `Error while fetching movie reviews` }) });
    },
    searchMovie: (req, res) => {
        const { query, page = 1 } = req.body;
        const url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=${page}`;
        const options = {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: 'Bearer ' + process.env.TMDB_API_KEY
            }
        };

        fetch(url, options)
            .then(res => res.json())
            .then(json => res.status(200).json(json))
            .catch(err => { console.log(err); return res.status(500).json({ message: `Error while fetching search results` }) });
    }
}

module.exports = appController;