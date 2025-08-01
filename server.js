const express = require('express');
const cors = require('cors');
const connectDB = require('./db'); // Import your DB connection function
require('dotenv').config(); // Load environment variables

const app = express();

// Connect to Database
connectDB();

// Init Middleware
app.use(express.json({ extended: false })); // Allows parsing of JSON request bodies
app.use(cors()); // Enable CORS for all origins (for development)

// Define API Routes
app.use('/api/patients', require('./routes/patients'));
app.use('/api/doctors', require('./routes/doctors'));
app.use('/api/appointments', require('./routes/appointments'));

// Basic route for testing server
app.get('/', (req, res) => res.send('API Running'));

const PORT = process.env.PORT || 5000; // Use port from .env or default to 5000

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));