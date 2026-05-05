const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/Authorcontroller");
router.post("/", ctrl.createAuthor);
router.get("/", ctrl.getAuthors);
router.get("/:id", ctrl.getAuthorById);
router.put("/:id", ctrl.updateAuthor);
router.delete("/:id", ctrl.deleteAuthor);
module.exports = router;
