const express = require('express');
const app = express();

// This allows your server to read JSON data
app.use(express.json());

// This connects your routes file
const itemRoutes = require('./routes/items');
app.use('/items', itemRoutes);

// This handles invalid routes
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// This starts your server on port 3000
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});