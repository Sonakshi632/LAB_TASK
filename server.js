const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const movieRoutes = require('./routes/movies');
app.use('/api/movies', movieRoutes);

// Serve frontend
app.use(express.static('public'));

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/moviesDB')
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Start server
app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});