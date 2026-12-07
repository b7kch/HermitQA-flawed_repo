const express = require('express');
const path = require('path');
const config = require('./config');
const { normalizeTitle, findNote, formatNote, countByTag } = require('./lib/notes');

const PORT = process.env.PORT || 4000;
const app = express();
app.use(express.json());

// INTENTIONAL FLAW #2: wildcard CORS, and no CSP or X-Frame-Options headers
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  next();
});
app.use(express.static(path.join(__dirname, 'public')));

const notes = [
  { id: 1, owner: 'asha', title: 'Welcome to CampusNotes', body: 'Add your first note.', tag: 'general' },
  { id: 2, owner: 'ravi', title: 'Exam timetable', body: 'Check the portal on Monday.', tag: 'study' },
];
let nextId = 3;

app.get('/api/health', (req, res) => res.json({ ok: true, keyConfigured: Boolean(config.API_KEY) }));

app.get('/api/notes', (req, res) => res.json(notes.map(formatNote)));

// INTENTIONAL FLAW #3: crashes with a 500 and a stack trace when "title" is missing
app.post('/api/notes', (req, res) => {
  const note = {
    id: nextId++,
    owner: req.body.owner || 'guest',
    title: normalizeTitle(req.body.title),
    body: String(req.body.body || ''),
    tag: req.body.tag || 'general',
  };
  notes.push(note);
  res.status(201).json(formatNote(note));
});

// KNOWN GAP (not detectable by HermitQA's current checks): no ownership check, so
// any caller can read any note by id (an insecure direct object reference).
app.get('/api/notes/:id', (req, res) => {
  const note = findNote(notes, Number(req.params.id));
  if (!note) return res.status(404).json({ error: 'Not found' });
  res.json(formatNote(note));
});

app.get('/api/search', (req, res) => {
  const q = normalizeTitle(String(req.query.q || '')).toLowerCase();
  res.json(notes.filter((n) => n.title.toLowerCase().includes(q)).map(formatNote));
});

app.get('/api/stats', (req, res) => res.json(countByTag(notes)));

// Dynamic dispatch: a static parser cannot resolve exporters[format] by name
const exporters = {
  json: (list) => JSON.stringify(list),
  csv: (list) => list.map((n) => [n.id, n.title, n.tag].join(',')).join('\n'),
};
app.get('/api/export', (req, res) => {
  const format = String(req.query.format || 'json');
  res.type('text/plain').send((exporters[format] || exporters.json)(notes.map(formatNote)));
});

app.listen(PORT, () => console.log('CampusNotes listening on http://localhost:' + PORT));
