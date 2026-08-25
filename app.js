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
    exercises: JSON.parse(localStorage.getItem('exercises') || '[]'),
    history: JSON.parse(localStorage.getItem('history') || '[]'),
    save: function() {
        localStorage.setItem('programmes', JSON.stringify(this.programmes));
        localStorage.setItem('sessions', JSON.stringify(this.sessions));
        localStorage.setItem('reflections', JSON.stringify(this.reflections));
        localStorage.setItem('exercises', JSON.stringify(this.exercises));
        localStorage.setItem('history', JSON.stringify(this.history));
    }
};

// Classes
class Programme {
    constructor(id, name, goal, start, end) {
        this.id = id;
        this.name = name;
        this.goal = goal;
        this.start = start;
        this.end = end;
    }
}
class Exercise {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
}

// Display functions
function displayActiveProgrammes() {
    const listEl = document.getElementById('active-programmes');
    listEl.innerHTML = '';
    Storage.programmes.forEach(p => {
        const li = document.createElement('li');
        li.textContent = p.name + ' (' + p.goal + ')';
        listEl.appendChild(li);
    });
}

function displayLatestNote() {
    const noteEl = document.getElementById('latest-note');
    if (Storage.reflections.latest) {
        noteEl.textContent = Storage.reflections.latest;
    }
}

function displayHistorySummary() {
    const summaryEl = document.getElementById('history-summary');
    summaryEl.innerHTML = '';
    Storage.history.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item.name + ' on ' + item.date;
        summaryEl.appendChild(li);
    });
}

function displayHistory() {
    const listEl = document.getElementById('history-list');
    listEl.innerHTML = '';
    Storage.history.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item.name + ': ' + item.reps + ' reps @ ' + item.load + 'kg (RPE ' + item.rpe + ')';
        listEl.appendChild(li);
    });
}

function suggestRecommendations() {
    if (Storage.history.length > 0) {
        const last = Storage.history[Storage.history.length - 1];
        document.getElementById('suggested-start-val').textContent = last.reps + ' reps';
        document.getElementById('next-set-val').textContent = (last.reps + 1) + ' reps';
        document.getElementById('confidence-val').textContent = last.rpe < 8 ? 'High' : 'Medium';
    }
}

function displayExercises() {
    const listEl = document.getElementById('exercise-list');
    listEl.innerHTML = '';
    Storage.exercises.forEach(ex => {
        const li = document.createElement('li');
        li.textContent = ex.name;
        listEl.appendChild(li);
    });
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    displayActiveProgrammes();
    displayLatestNote();
    displayHistorySummary();
    displayHistory();
    displayExercises();
    suggestRecommendations();
    // Load saved note into textarea
    if (Storage.reflections.latest) {
        document.getElementById('notes-text').value = Storage.reflections.latest;
    }
});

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
        Storage.reflections['latest'] = notes;
        Storage.save();
        document.getElementById('latest-note').textContent = notes;
        alert('Reflection saved');
    });
}

// Handle exercise library
const exForm = document.getElementById('exercise-form');
if (exForm) {
    exForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('exercise-name').value;
        const id = Date.now();
        const exercise = new Exercise(id, name);
        Storage.exercises.push(exercise);
        // Add to history sample with dummy reps, load, rpe
        const histEntry = { id: Date.now(), name: name, date: new Date().toLocaleDateString(), reps: 10, load: 50, rpe: 8 };
        Storage.history.push(histEntry);
        Storage.save();
        displayExercises();
        displayHistory();
        displayHistorySummary();
        suggestRecommendations();
        exForm.reset();
    });
}

// Handle clear history
const clearHistBtn = document.getElementById('clear-history');
if (clearHistBtn) {
    clearHistBtn.addEventListener('click', () => {
        Storage.history = [];
        Storage.save();
        displayHistory();
        displayHistorySummary();
        suggestRecommendations();
    });
}
