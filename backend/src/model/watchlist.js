const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email: {type: String, required: true},
    movieId: {type: String, required: true},
    type: {type : String, required: true} // wishlist or already watched
});

module.exports= mongoose.model('Watchlist', userSchema);