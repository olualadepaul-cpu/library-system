const mongoose = require('mongoose');
const LibraryAttendantSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    staffId: {
        type: String
    },
}, { timestamps: true });
module.exports = mongoose.model('LibraryAttendant', LibraryAttendantSchema);