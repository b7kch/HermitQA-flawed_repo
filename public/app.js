const list = document.getElementById('notes');
const msg = document.getElementById('msg');

async function load() {
  const res = await fetch('/api/notes');
  render(await res.json());
  const stats = await (await fetch('/api/stats')).json();
  document.getElementById('stats').textContent = Object.entries(stats).map(([k, v]) => k + ': ' + v).join(' | ');
}

function render(notes) {
  list.replaceChildren();
  notes.forEach((n) => {
    const li = document.createElement('li');
    // INTENTIONAL FLAW #4: user text is rendered with innerHTML (stored XSS)
    li.innerHTML = '<strong>' + n.title + '</strong> <em>' + n.tag + '</em><p>' + n.body + '</p>';
    list.appendChild(li);
  });
}

document.getElementById('note-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value;
  const body = document.getElementById('body').value;
  const res = await fetch('/api/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // an empty title is dropped by JSON.stringify, which triggers the server crash
    body: JSON.stringify({ title: title || undefined, body: body || undefined }),
  });
  msg.textContent = res.ok ? 'Saved.' : 'Server error: ' + res.status;
  if (res.ok) load();
});

document.getElementById('refresh').addEventListener('click', load);
load();
