// req ayegi to kya hoga
const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');


// fetch krega aur json me dega
router.get('/', async (req, res) => {
    const movies = await Movie.find();
    res.json(movies);
});

router.post('/', async (req, res) => {
    try {
        const movie = new Movie(req.body);
        const saved = await movie.save();
        res.json(saved);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.get('/:id', async (req, res) => {
    const movie = await Movie.findById(req.params.id);
    res.json(movie);
});

router.put('/:id', async (req, res) => {
    const updated = await Movie.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(updated);
});

router.delete('/:id', async (req, res) => {
    await Movie.findByIdAndDelete(req.params.id);
    res.json({ message: "Movie deleted" });
});

module.exports = router;