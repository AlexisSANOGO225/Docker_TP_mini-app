const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// GET /tasks -> lister toutes les tâches
router.get('/', async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST /tasks -> ajouter une tâche
router.post('/', async(req, res) => {
    try {
        const task = new Task({ name: req.body.name });
        const savedTask = await task.save();
        res.status(201).json(savedTask);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// PUT /tasks/:id -> modifier une tâche
router.put('/:id', async (req, res) => {
    try {
        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            { name: req.body.name, completed: req.body.completed },
            { new: true }
        );
        res.json(updatedTask);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE /tasks/:id -> supprimer une tâche
router.delete('/:id', async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);
        res.json({ message: 'Tâche supprimée' });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;