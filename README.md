# Study Track

Study Track is a small React app for managing university tasks. Add a task with its course name, mark it done, and see how much work you have finished.

## Features

- Add, complete and delete tasks
- Filter tasks by status
- See your completion percentage
- Keep tasks after a page refresh with browser local storage

## Run locally

You need Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the URL shown in your terminal. To create a production build, run `npm run build`.

## Code overview

| File | What it does |
| --- | --- |
| `index.html` | Provides the root element for React |
| `src/main.jsx` | Starts React and loads the CSS |
| `src/App.jsx` | Stores tasks in state, renders the task list, and saves changes |
| `src/style.css` | Styles the layout for desktop and mobile |
