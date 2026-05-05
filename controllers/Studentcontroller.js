var Student = require('../models/Student');
module.exports.createstudent = async (req, res) => {
    try {
  res.json(await Student.create(req.body));
} catch (error) {
    res.status(500).json({ message: error.message });
    } 
};
module.exports.getstudents = async (req, res) => {
    try {
        res.json(await Student.find());
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
module.exports.getstudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: "student not found" });
        }
        res.json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};