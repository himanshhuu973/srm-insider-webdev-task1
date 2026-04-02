const express = require('express');
const router = express.Router();
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');

// Path to your database file
const dataPath = './data/items.json';

// Helper function to read data from JSON file
function readData() {
    const data = fs.readFileSync(dataPath, 'utf-8');
    return JSON.parse(data);
}

// Helper function to save data to JSON file
function saveData(data) {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

// GET /items - Fetch all items
router.get('/', (req, res) => {
    const items = readData();
    res.status(200).json(items);
});

// POST /items - Add a new item
router.post('/', (req, res) => {
    const { title, description } = req.body;

    // Input validation
    if (!title || !description) {
        return res.status(400).json({ error: 'Title and description are required' });
    }

    const newItem = {
        id: uuidv4(),
        title,
        description,
        createdAt: new Date().toISOString()
    };

    const items = readData();
    items.push(newItem);
    saveData(items);

    res.status(201).json({ message: 'Item added successfully', item: newItem });
});

// DELETE /items/:id - Delete an item by ID
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const items = readData();

    const index = items.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Item not found' });
    }

    items.splice(index, 1);
    saveData(items);

    res.status(200).json({ message: 'Item deleted successfully' });
});

module.exports = router;