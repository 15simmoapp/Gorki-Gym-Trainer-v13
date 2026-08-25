# Gorki Gym Trainer V13 Alpha Sprint 3

This is the Sprint 3 build package combining Sprint 2.1 fixes and Sprint 3 features.

## Included Files

- `index.html`: Main HTML file with navigation tabs for Home, Sessions, Progress, Quests, More, and additional UI for library, history, recommendations.
- `style.css`: Basic and improved mobile styles.
- `app.js`: JavaScript with navigation logic, Programme Builder form, reflection notes retrieval, exercise library, exercise history, recommendations, and local storage persistence.
- `manifest.json`: Basic PWA manifest.
- `service-worker.js`: Simple service worker for offline caching.
- `assets/`: Placeholder folder for future assets.

## Features

- **Notes Retrieval**: Loads and displays latest saved note on Home and Sessions.
- **Exercise Library**: Add exercises to library, stored in localStorage.exercises.
- **Exercise History**: Automatically logs exercise history entries when adding exercises, displays full history and summary on Home.
- **Recommendations**: Suggested start reps, next-set recommendation, and a confidence indicator based on RPE.
- **Extra Set Placeholder**: UI placeholder for extra set recommendation.
- **Improved Home Dashboard**: Shows active programmes, latest note, exercise history summary.
- **Local Storage Persistence**: Programmes, sessions, reflections, exercises, and history persist through refreshes.

## Getting Started

1. Open `index.html` in a browser (via GitHub Pages or a local server) to view the app.
2. Use the Programme Builder form under Sessions to create programmes.
3. View active programmes on Home.
4. Add workout notes under Session Reflection and save.
5. Use Exercise Library form under Sessions to add exercises. History and recommendations update.

## Deployment Instructions

Upload the contents of this package to your GitHub repository root as done previously. Ensure GitHub Pages is enabled for the `main` branch and root folder.

## Next Sprint

Work will continue on further session workflows, coaching engine logic refinements, and progress/tracking features.
