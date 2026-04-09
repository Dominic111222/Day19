const service = require("../services/notesService");

// GET ALL
exports.getNotes = async (req, res) => {
  const notes = await service.getNotes();
  res.json(notes);
};

// GET BY ID
exports.getNoteById = async (req, res) => {
  const notes = await service.getNotes();
  const note = notes.find(n => n.id == req.params.id);

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.json(note);
};

exports.addNote = async (req, res) => {
 const { title, status, date, time, priority } = req.body;

  if (!title || !status || !time) {
    return res.status(400).json({ message: "Fields required" });
  }

 const newNote = {
  id: Date.now(),
  title,
  status,
  date,        
  time,
  priority,        
  completed: false
};

  const saved = await service.addNote(newNote);
  res.status(201).json(saved);
};

// DELETE NOTE
exports.deleteNote = async (req, res) => {
  const notes = await service.getNotes();
  const exists = notes.find(n => n.id == req.params.id);

  if (!exists) {
    return res.status(404).json({ message: "Note not found" });
  }

  await service.deleteNote(parseInt(req.params.id));
  res.json({ message: "Note deleted" });
};

// UPDATE NOTE
exports.updateNote = async (req, res) => {
  const updated = await service.updateNote(req.body);

  if (!updated) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.json({ data: updated });
};