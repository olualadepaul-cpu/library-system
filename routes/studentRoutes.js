const express = require("express");
const router = express.Router();
const StudentController = require("../controllers/Studentcontroller.js");
router.post("/", StudentController.createstudent);
router.get("/", StudentController.getstudents);
router.get("/:id", StudentController.getstudentById);
module.exports = router;