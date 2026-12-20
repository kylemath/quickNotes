const form = document.getElementById('note-form');
const input = document.getElementById('note-input');
const list = document.getElementById('notes');

let notes = [];
try {
    notes = JSON.parse(localStorage.getItem('notes')) || [];
} catch (e) { }

function render() {
    list.innerHTML = '';
    for (const note of notes) {
        const li = document.createElement('li');
        const time = document.createElement('span');
        time.className = 'time';
        time.textContent = new Date(note.time).toLocaleString();
        const text = document.createElement('div');
        text.className = 'text';
        text.textContent = note.text;
        li.append(time, text);
        list.append(li);
    }
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    notes.unshift({ text, time: Date.now() });
    try {
        localStorage.setItem('notes', JSON.stringify(notes));
    } catch (e) { }
    input.value = '';
    render();
});

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) form.requestSubmit();
});

render();