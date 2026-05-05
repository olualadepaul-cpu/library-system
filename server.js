require('dotenv').config(); // Load environment variables from .env file
const express = require('express'); 
const connectDB = require('./config/db'); // Import the database connection function
const cors = require('cors'); // Import the CORS middleware
const app = express(); 

connectDB();  

// middleware
app.use(express.json());
app.use(cors()); // Enable CORS for all routes
app.get('/', (req, res) => {
    res.send("library API is running");
});
// routes
app.use('/authors', require('./routes/authorRoutes'));
app.use('/students', require('./routes/studentRoutes'));
app.use('/libraryAttendants', require('./routes/libraryAttendantRoutes'));
app.use('/books', require('./routes/bookRoutes'));
const PORT = process.env.PORT || 2020; 
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});