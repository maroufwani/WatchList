const express = require('express');
const watchlistController = require('../controllers/watchlistController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/add', authMiddleware.protect, watchlistController.addToWatchlist);
router.post('/remove', authMiddleware.protect, watchlistController.removeFromWatchlist);
router.get('/list', authMiddleware.protect, watchlistController.getWatchlist);
router.get('/status/:movieId', authMiddleware.protect, watchlistController.getStatus);

module.exports = router;
