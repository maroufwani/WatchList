const watchListDao = require('../dao/watchListDao');

const watchlistController = {
    addToWatchlist: async (req, res) => {
        try {
            const { movieId, type } = req.body;
            const email = req.user.email;
            const existing = await watchListDao.findOne(email, movieId, type);
            if (existing) {
                return res.status(400).json({
                    message: 'Movie already in your ' + (type === 'wishlist' ? 'wishlist' : 'watched list')
                });
            }
            const item = await watchListDao.create({ email, movieId, type });
            res.status(201).json({
                message: 'Added to ' + (type === 'wishlist' ? 'wishlist' : 'watched list'),
                item: item
            });
        } catch (err) {
            console.log(err);
            return res.status(500).json({ message: 'Internal server error' });
        }
    },
    removeFromWatchlist: async (req, res) => {
        try {
            const { movieId, type } = req.body;
            const email = req.user.email;
            const removed = await watchListDao.remove(email, movieId, type);
            if (!removed) {
                return res.status(404).json({ message: 'Item not found in your list' });
            }
            res.status(200).json({
                message: 'Removed from ' + (type === 'wishlist' ? 'wishlist' : 'watched list')
            });
        } catch (err) {
            console.log(err);
            return res.status(500).json({ message: 'Internal server error' });
        }
    },
    getWatchlist: async (req, res) => {
        try {
            const email = req.user.email;
            const items = await watchListDao.findByEmail(email);
            res.status(200).json({ items: items });
        } catch (err) {
            console.log(err);
            return res.status(500).json({ message: 'Internal server error' });
        }
    },
    getStatus: async (req, res) => {
        try {
            const { movieId } = req.params;
            const email = req.user.email;
            const items = await watchListDao.findByEmailAndMovie(email, movieId);
            const status = {
                wishlist: false,
                watched: false
            };
            items.forEach(item => {
                if (item.type === 'wishlist') status.wishlist = true;
                if (item.type === 'watched') status.watched = true;
            });
            res.status(200).json(status);
        } catch (err) {
            console.log(err);
            return res.status(500).json({ message: 'Internal server error' });
        }
    }
};

module.exports = watchlistController;
