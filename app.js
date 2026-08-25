// Basic navigation
const sections = document.querySelectorAll('.section');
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
    save: function() {
        localStorage.setItem('programmes', JSON.stringify(this.programmes));
        localStorage.setItem('sessions', JSON.stringify(this.sessions));
    }
};

// Sample data models
class Programme {
    constructor(id, name) {
        this.id = id;
        this.name = name;
        this.sessions = [];
    }
}
class Session {
    constructor(id, name) {
        this.id = id;
        this.name = name;
        this.completed = false;
    }
}

// Example: add sample programme if none
if (Storage.programmes.length === 0) {
    const p = new Programme(Date.now(), 'Autumn Lean Bulk');
    Storage.programmes.push(p);
    Storage.save();
}
