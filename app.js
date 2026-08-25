// Basic navigation
const sections = document.querySelectorAll('section.section');
const navButtons = document.querySelectorAll('nav button');
navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-section');
        sections.forEach(s => s.classList.remove('active'));
        document.getElementById(target).classList.add('active');
    });
});

// Local storage scaffolding
const Storage = {
    programmes: JSON.parse(localStorage.getItem('programmes') || '[]'),
    sessions: JSON.parse(localStorage.getItem('sessions') || '[]'),
    reflections: JSON.parse(localStorage.getItem('reflections') || '{}'),
    save: function() {
        localStorage.setItem('programmes', JSON.stringify(this.programmes));
        localStorage.setItem('sessions', JSON.stringify(this.sessions));
        localStorage.setItem('reflections', JSON.stringify(this.reflections));
    }
};

class Programme {
    constructor(id, name, goal, start, end) {
        this.id = id;
        this.name = name;
        this.goal = goal;
        this.start = start;
        this.end = end;
    }
}

// Display active programmes on Home
function displayActiveProgrammes() {
    const listEl = document.getElementById('active-programmes');
    listEl.innerHTML = '';
    Storage.programmes.forEach(p => {
        const li = document.createElement('li');
        li.textContent = p.name + ' (' + p.goal + ')';
        listEl.appendChild(li);
    });
}

// Handle programme creation
const progForm = document.getElementById('programme-form');
if (progForm) {
    progForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('programme-name').value;
        const goal = document.getElementById('programme-goal').value;
        const start = document.getElementById('programme-start').value;
        const end = document.getElementById('programme-end').value;
        const id = Date.now();
        const programme = new Programme(id, name, goal, start, end);
        Storage.programmes.push(programme);
        Storage.save();
        displayActiveProgrammes();
        progForm.reset();
    });
}

// Handle reflection notes
const saveRefl = document.getElementById('save-reflection');
if (saveRefl) {
    saveRefl.addEventListener('click', () => {
        const notes = document.getElementById('notes-text').value;
        // Using a single reflection ID for demo; in real use, sessionId would bind
        Storage.reflections['latest'] = notes;
        Storage.save();
        alert('Reflection saved');
    });
}

// Initialize display
displayActiveProgrammes();
