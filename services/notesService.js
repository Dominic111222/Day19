const fs = require('fs').promises;
const path = require('path');

const filePath = path.join(__dirname, '../data/notes.json');


async function getNotes() {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data || "[]");
}


async function addNote(newNote) {
    const notes = await getNotes();

    notes.push(newNote);

    await fs.writeFile(filePath, JSON.stringify(notes, null, 2));

    return newNote;
}


async function deleteNote(id) {
    const notes = await getNotes();

    const filtered = notes.filter(n => n.id !== id);

    await fs.writeFile(filePath, JSON.stringify(filtered, null, 2));

    return true;
}


async function updateNote(updatedNote) {
    const notes = await getNotes();

    const index = notes.findIndex(n => n.id == updatedNote.id);

    if (index === -1) return null;

    notes[index] = {
        ...notes[index],
        ...updatedNote
    };

    await fs.writeFile(filePath, JSON.stringify(notes, null, 2));

    return notes[index];
}

module.exports = {
    getNotes,
    addNote,
    deleteNote,
    updateNote
};