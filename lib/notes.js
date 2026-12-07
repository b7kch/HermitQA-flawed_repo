const config = require('../config');

// Shared helper used by POST /api/notes and GET /api/search
function normalizeTitle(title) {
  return title.trim().slice(0, 80); // throws when title is undefined
}

function findNote(notes, id) {
  return notes.find((n) => n.id === id);
}

function formatNote(note) {
  return { id: note.id, owner: note.owner, title: note.title, body: note.body, tag: note.tag };
}

function countByTag(notes) {
  const counts = {};
  config.DEFAULT_TAGS.forEach((t) => (counts[t] = 0));
  notes.forEach((n) => (counts[n.tag] = (counts[n.tag] || 0) + 1));
  return counts;
}

module.exports = { normalizeTitle, findNote, formatNote, countByTag };
