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
    programmes: [],
    sessions: [],
    activeSession: null,
    reflections: {},
    exercises: [],
    history: [],
    save: function() {
        localStorage.setItem('programmes', JSON.stringify(this.programmes));
        localStorage.setItem('sessions', JSON.stringify(this.sessions));
        localStorage.setItem('activeSession', JSON.stringify(this.activeSession));
        localStorage.setItem('reflections', JSON.stringify(this.reflections));
        localStorage.setItem('exercises', JSON.stringify(this.exercises));
        localStorage.setItem('history', JSON.stringify(this.history));
    }
};

// Load storage
(function() {
    try {
        const p = JSON.parse(localStorage.getItem('programmes') || '[]');
        const s = JSON.parse(localStorage.getItem('sessions') || '[]');
        const a = JSON.parse(localStorage.getItem('activeSession') || 'null');
        const r = JSON.parse(localStorage.getItem('reflections') || '{}');
        const e = JSON.parse(localStorage.getItem('exercises') || '[]');
        const h = JSON.parse(localStorage.getItem('history') || '[]');
        Storage.programmes = p;
        Storage.sessions = s;
        Storage.activeSession = a;
        Storage.reflections = r;
        Storage.exercises = e;
        Storage.history = h;
        // Remove seed data if exists
        Storage.programmes = Storage.programmes.filter(p => p.name !== 'Autumn Lean Bulk');
        if (Storage.activeSession && Storage.activeSession.programmeName === 'Autumn Lean Bulk') {
            Storage.activeSession = null;
        }
        Storage.history = Storage.history.filter(h => false); // clear history entries
    } catch(e) {
        console.error('Error loading storage', e);
    }
})();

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
class Session {
    constructor(id, programmeId, programmeName, name) {
        this.id = id;
        this.programmeId = programmeId;
        this.programmeName = programmeName;
        this.name = name;
        this.status = 'Planned';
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
    if (!listEl) return;
    listEl.innerHTML = '';
    Storage.programmes.forEach(p => {
        const li = document.createElement('li');
        li.textContent = p.name + ' (' + p.goal + ')';
        listEl.appendChild(li);
    });
}
function displaySessionProgrammeOptions() {
    const progSelect = document.getElementById('session-programme-select');
    if (!progSelect) return;
    progSelect.innerHTML = '<option value="" disabled selected>Select Programme</option>';
    Storage.programmes.forEach(p => {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = p.name;
        progSelect.appendChild(opt);
    });
}
function displaySessionOptions() {
    const sel = document.getElementById('session-select');
    if (!sel) return;
    sel.innerHTML = '<option value="" disabled selected>Select Session</option>';
    Storage.sessions.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s.id;
        opt.textContent = s.name + ' (' + s.programmeName + ')';
        sel.appendChild(opt);
    });
}
function displayLatestNote() {
    const noteEl = document.getElementById('latest-note');
    if (noteEl && Storage.reflections.latest) {
        noteEl.textContent = Storage.reflections.latest;
    }
}
function displayHistorySummary() {
    const summaryEl = document.getElementById('history-summary');
    if (!summaryEl) return;
    summaryEl.innerHTML = '';
    Storage.history.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item.name + ' on ' + item.date;
        summaryEl.appendChild(li);
    });
}
function displayHistory() {
    const listEl = document.getElementById('history-list');
    if (!listEl) return;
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
    } else {
        document.getElementById('suggested-start-val').textContent = '';
        document.getElementById('next-set-val').textContent = '';
        document.getElementById('confidence-val').textContent = '';
    }
}
function displayExercises() {
    const listEl = document.getElementById('exercise-list');
    if (!listEl) return;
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
    displaySessionProgrammeOptions();
    displaySessionOptions();

    // Load saved note
    if (Storage.reflections.latest) {
        const notesText = document.getElementById('notes-text');
        if (notesText) notesText.value = Storage.reflections.latest;
    }
    // Load active session if exists
    if (Storage.activeSession) {
        const sessionSelect = document.getElementById('session-select');
        if (sessionSelect) sessionSelect.value = Storage.activeSession.id;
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
        displaySessionProgrammeOptions();
        progForm.reset();
    });
}

// Handle session creation
const sessionForm = document.getElementById('session-form');
if (sessionForm) {
    sessionForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const progId = document.getElementById('session-programme-select').value;
        if (!progId) return alert('Please select a programme');
        const programme = Storage.programmes.find(p => p.id == progId);
        const name = document.getElementById('session-name').value;
        const id = Date.now();
        const session = new Session(id, progId, programme ? programme.name : '', name);
        Storage.sessions.push(session);
        Storage.activeSession = session;
        Storage.save();
        displaySessionOptions();
        const sessionSelectEl = document.getElementById('session-select');
        if (sessionSelectEl) sessionSelectEl.value = session.id;
        sessionForm.reset();
    });
}

// Handle active session selection
const sessionSel = document.getElementById('session-select');
if (sessionSel) {
    sessionSel.addEventListener('change', () => {
        const sid = sessionSel.value;
        const session = Storage.sessions.find(s => s.id == sid);
        if (session) {
            Storage.activeSession = session;
            Storage.save();
        }
    });
}

// Handle reflection notes
const saveRefl = document.getElementById('save-reflection');
if (saveRefl) {
    saveRefl.addEventListener('click', () => {
        const notesEl = document.getElementById('notes-text');
        if (notesEl) {
            const notes = notesEl.value;
            Storage.reflections['latest'] = notes;
            Storage.save();
            displayLatestNote();
            alert('Reflection saved');
        }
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
        Storage.save();
        displayExercises();
        // Only log history if session is active
        if (Storage.activeSession) {
            const histEntry = { id: Date.now(), name: name, date: new Date().toLocaleDateString(), reps: 10, load: 50, rpe: 8, sessionId: Storage.activeSession.id };
            Storage.history.push(histEntry);
            Storage.save();
            displayHistory();
            displayHistorySummary();
            suggestRecommendations();
        } else {
            alert('Please select an active session to log history. Exercise added to library only.');
        }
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

// End of corrected app.js
