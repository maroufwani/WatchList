const express = require('express');
const appController = require('../controllers/appController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/movies-list', appController.moviesList);
router.get('/movie-details/:movieId', appController.movieDetails);
router.post('/search-movies', appController.searchMovie);
router.post('/movie-reviews', appController.movieReviews);

module.exports = router;