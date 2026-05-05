const Book = require('../models/book');
const Student = require('../models/Student');
const LibraryAttendant = require('../models/LibraryAttendant');
console.log(Book);
module.exports.createBook = async (req, res) => {
    try {
   res.json(await Book.create(req.body));
} catch (error) {
    res.status(500).json({ message: error.message });
   }  
};
module.exports.getBooks = async (req, res) => {
    try {
        res.json(await Book.find().populate("authors"));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
module.exports.getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id)
            .populate("authors")
            .populate("borrowedBy")
            .populate("issuedBy");
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
module.exports.updateBook = async (req, res) => {
    try{
    const{ title, isbn, authors } = req.body;
    const book = await Book.findByIdAndUpdate(req.params.id, { title, isbn, authors }, { new: true });
    res.json(book);
    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }
    res.json(book); 
    } catch (error) {
    res.status(500).json({ message: error.message });
    }
};
exports.deleteBook = async (req, res) => {
    try{
        const book = await Book.findByIdAndDelete(req.params.id);
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }
        res.json({ message: "Book deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
module.exports.borrowBook = async (req, res) => {
    try {
        const { studentId, LibraryAttendantId } = req.body;
        if (!studentId || !LibraryAttendantId) { // Check if both StudentId and LibraryAttendantId are provided
            return res.status(400).json({ message: "studentId and LibraryAttendantId are required" });
        }
        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }
        if (book.status === "OUT") {
            return res.status(400).json({ message: "Book is already borrowed" });
        }
        const student = await Student.findById(studentId);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        const libraryAttendant = await LibraryAttendant.findById(LibraryAttendantId);
        if (!libraryAttendant) {
            return res.status(404).json({ message: "Library Attendant not found" });
        }
        book.status = "OUT";
        book.borrowedBy = req.body.studentId;
        book.issuedBy = req.body.LibraryAttendantId;
        book.returnDate = req.body.returnDate;
        
        await book.save();
        res.json({ message: "book borrowed success", book});
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
module.exports.returnBook = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }
        if (book.status === "IN") {
            return res.status(400).json({ message: "Book not borrowed" });
        }
        if (!req.body.returnDate) {
            return res.status(400).json({ message: "Return date is required" });
        }
        book.status = "IN";
        book.borrowedBy = null;
        book.issuedBy = null;
        book.returnDate = req.body.returnDate;
        await book.save();
        res.json(book);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};  

