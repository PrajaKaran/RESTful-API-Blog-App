const express = require('express');
const cors = require('cors');

// Initialize the Express application
const app = express();

// Middleware
app.use(cors()); // Enable CORS for cross-origin requests
app.use(express.json()); // Parse incoming JSON requests

// Import routes
const postsRoutes = require('./routes/posts');

// Use the routes for '/api/posts' endpoint
app.use('/api/posts', postsRoutes);

// Serve static files (frontend) from the 'public' directory
app.use(express.static('public'));

// Note: Removed the generic '/' route so that express.static serves public/index.html instead

// Set the server port
const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
