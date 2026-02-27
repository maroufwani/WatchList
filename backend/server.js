require('dotenv').config();
const express = require('express');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');
const authRoutes = require('./src/routes/authRoutes');
const cors = require('cors');
const appRoutes = require('./src/routes/appRoutes');
const watchlistRoutes = require('./src/routes/watchlistRoutes');
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log(`MongoDB connected!`))
    .catch((err) => console.log(`MongoDB connection failed: ${err}`))

const corsOptions = {
    origin: process.env.CLIENT_URL,
    credentials: true,
};

const app = express();

app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());

app.use('/auth', authRoutes);
app.use('/app', appRoutes);
app.use('/watchlist', watchlistRoutes);

const PORT = 5001;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});