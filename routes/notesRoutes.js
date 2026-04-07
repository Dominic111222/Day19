const express = require("express");
const router = express.Router();

const {
  getNotes,
  getNoteById,
  addNote,
  deleteNote,
  updateNote
} = require("../controllers/notesController");

router.get("/", getNotes);
router.get("/:id", getNoteById);
router.post("/", addNote);
router.delete("/:id", deleteNote);
router.put("/", updateNote);

module.exports = router;