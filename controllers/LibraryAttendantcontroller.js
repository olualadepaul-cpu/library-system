const LibraryAttendant = require('../models/LibraryAttendant');
exports.createLibraryAttendant = async (req, res) => {
    try {
  res.json(await LibraryAttendant.create(req.body));  
} catch (error) {
    res.status(500).json({ message: error.message });
    }      
};
exports.getLibraryAttendant = async (req, res) => {
    try {
        res.json(await LibraryAttendant.find());
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};