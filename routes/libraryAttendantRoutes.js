const express = require("express");
const router = express.Router();
const LibraryAttendantcontroller = require("../controllers/LibraryAttendantcontroller");
router.post("/", LibraryAttendantcontroller.createLibraryAttendant);
router.get("/", LibraryAttendantcontroller.getLibraryAttendant);
module.exports = router;