const Watchlist = require('../model/watchlist')
const watchListDao = {
    findByEmail: async (email) => {
        const items = await Watchlist.find({ email });
        return items;
    },
    findOne: async (email, movieId, type) => {
        const item = await Watchlist.findOne({ email, movieId, type });
        return item;
    },
    findByEmailAndMovie: async (email, movieId) => {
        const items = await Watchlist.find({ email, movieId });
        return items;
    },
    create: async (data) => {
        try {
            const newItem = new Watchlist(data);
            return await newItem.save();
        } catch (err) {
            console.log(err);
            const error = new Error("Something went wrong");
            error.code = 'ERROR_500';
            throw error;
        }
    },
    remove: async (email, movieId, type) => {
        try {
            return await Watchlist.findOneAndDelete({ email, movieId, type });
        } catch (err) {
            console.log(err);
            const error = new Error("Something went wrong");
            error.code = 'ERROR_500';
            throw error;
        }
    }
}

module.exports = watchListDao;