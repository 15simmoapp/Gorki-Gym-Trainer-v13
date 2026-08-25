# Gorki Gym Trainer V13 Alpha Sprint 3 Rework

This build addresses validation defects and implements basic Session Engine scaffolding.

## Included Files

- `index.html`: Updated with session creation and selection UI, and modifications to home dashboard logic.
- `style.css`: Basic and improved mobile styles.
- `app.js`: JavaScript with navigation logic, Programme Builder form, Session Builder and selection, exercise library, exercise history logging only when active session selected, reflections retrieval, and local storage persistence modifications.
- `manifest.json`: Basic PWA manifest.
- `service-worker.js`: Service worker for offline caching.
- `assets/`: Placeholder folder.

## Key Changes in Sprint 3 Rework

### Seed Data Removal
- Automatic seed programme (Autumn Lean Bulk) removed on load.
- Previous history cleared automatically.

### Programme and Session Hierarchy
- Programme Builder allows creating programmes, stored in local storage.
- Session Builder allows creating sessions under a selected programme.
- Active Session selection dropdown available; active session used for logging history.
- Storage.activeSession saves current session.

### Exercise Library and History Logging
- Adding exercise to library no longer auto-generates history unless an active session exists.
- If active session is selected, adding an exercise logs a default history entry (exercise name, reps:10, load:50, rpe:8, sessionId).
- History entries require active session.

### Home Dashboard Logic
- Home shows active programmes only (no seed data).
- Latest Note and Exercise History Summary updated based on Storage.history for logged workouts.
- History summary cleared when no session logged.

### Notes Retrieval
- Session Reflection notes persist and display correctly.

## Getting Started

1. Open `index.html` in a browser (via GitHub Pages or local server).
2. Create a programme using Programme Builder under Sessions.
3. Create one or more sessions under the created programme via Session Builder.
4. Select an active session from the dropdown.
5. Add exercises via Exercise Library; note that exercise history logs occur only when active session is selected.
6. View Home Dashboard for programme, exercise history summary, and notes.

## Validation

1. **Seed Data Removed**
   * Expect Active Programmes list to reflect user-created programmes only; no 'Autumn Lean Bulk'.
2. **Session Creation**
   * Programme Builder should create programme, displayed under Active Programmes.
   * Session Builder should allow selecting programme and creating sessions.
   * Session dropdown should list created sessions.
   * Active session selection should persist.
3. **Exercise History Logging**
   * Add exercise without active session: history not created, exercise appears in library only, and alert appears.
   * With active session selected, adding an exercise logs history; appears in history summary and full history.
   * Removing history via Clear History should clear summary and full history.
   * Home dashboard Next Session logic remains placeholder.
4. **Notes Retrieval**
   * Same as Sprint 3: notes saved and retrieved properly.

## Deployment Instructions

Upload the contents of this package to your GitHub repository root as before. Ensure GitHub Pages is enabled for the `main` branch.

Commit message example: `Sprint 3 Rework – Session Engine scaffolding & history fix`.

## Next Sprint

Continue developing coaching engine logic based on structured workout data from sessions rather than pre-created exercises. Also refine session workflows, exercise logging, and history management.
