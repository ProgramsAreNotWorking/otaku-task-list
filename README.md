# otaku-task-list

An offline-first task manager built with React and TypeScript. Everything — tasks,
user settings and a custom background image — lives in the browser's IndexedDB, so
the app works without a backend, survives reloads and keeps each visitor's data
private.

## Live demo

👉 **Try it here: https://programsarenotworking.github.io/otaku-task-list/**

---

## Features

1. **Create tasks** — the blue `+` button opens a modal form with name, description,
   date and a *Finished* checkbox; submitting saves the task to IndexedDB.
2. **Edit tasks** — click any task card to reopen the same modal form pre-filled;
   the edit model persists changes through the same view.
3. **Delete tasks** — the delete/reset action inside the edit modal removes the task
   from the store and the list.
4. **Toggle state from the card** — the checkbox on each task flips between `TODO`
   and `FINISHED` and persists immediately.
5. **Live search** — the search bar filters the list by name (case-insensitive,
   partial match) as you type; clearing it shows every task again.
6. **Filter model** — filters already support `name`, `state` (`ALL` / `FINISHED` /
   `TODO`) and `today`; the search bar currently wires the name filter.
7. **User settings** — the gear button opens a settings modal where you set a
   username (shown in the header greeting) and upload a background image.
8. **Custom background** — the chosen image is stored as a `Blob` in IndexedDB and
   applied immediately via an object URL, falling back to the bundled SVG.
9. **Keyboard shortcut** — `Ctrl + L` focuses the search bar from anywhere.
10. **Offline & private** — no server, no account, no network calls; tasks and
    settings live in the browser's IndexedDB and survive reloads.
11. **Reusable modal** — one global modal store (`ModalService` + `ModalHost` portal)
    serves both the task form and the settings form.
12. **Responsive layout** — the modal forms adapt to the viewport with CSS Modules;
    the task list uses a responsive CSS grid.

## Tech stack

| Area | Choice |
|---|---|
| UI | React 18, TypeScript (strict), CSS Modules |
| Forms | Formik |
| Persistence | IndexedDB via [`idb`](https://github.com/jakearchibald/idb) |
| Tooling | Create React App (react-scripts 5), ESLint |
| Deploy | GitHub Actions → GitHub Pages |

## Architecture

The app is layered so that the UI never touches the database directly:

```
components (views)          App, SearchBar, TaskList, Task, TaskForm, ConfForm, ModalHost
        │  useSyncExternalStore / props
        ▼
stores (read models)        TaskStore, SettingsStore
        │  actions / reload after write
        ▼
services (data & rules)      TaskService, SettingsService, ModalService
        │  contracts in src/interfaces
        ▼
IndexDB (Database)           idb wrapper bound to one object store
        ▼
IndexedDB ("taskList" v2)    stores: task, settings
```

Key decisions:

- **Contracts first.** Every boundary has an interface in `src/interfaces`
  (`Database`, `TaskManager`, `TaskFormModel`, `Settings`, `ModalEntry`,
  `ModalService`, `ModalHost`, …). Views depend on interfaces, not implementations.
- **Stores as external stores.** `TaskStore` and `SettingsStore` expose
  `subscribe` / `getSnapshot` and are consumed with `useSyncExternalStore`. After
  every write they re-read IndexedDB and notify, so the database is always the
  source of truth and every subscriber stays in sync.
- **One reusable modal.** `ModalService` holds a `ModalEntry` (an `id` plus a
  `ReactNode`); `ModalHost` renders it in a portal with a `key` per open, so each
  form mounts fresh.
- **Form strategy.** `TaskForm` is a single view driven by a `TaskFormModel`
  instance passed by the opener: `CreateTaskFormModel` and `EditTaskFormModel`
  implement the same contract, so the create and edit flows share the UI without
  duplicating it.
- **Database schema.** `taskList` v2 with two stores: `task` (`keyPath: "id"`,
  `autoIncrement`) and `settings` (out-of-line key). The upgrade callback creates
  each store only if missing. See `docs/memoryDB structure.drawio`.

## Project structure

```
src/
├── components/        UI: TaskForm, Tasklist, Task, SearchBar, ModalHost, configuration/
├── interfaces/        contracts: Database, TaskManager, TaskFormModel, Settings, Modal…
├── services/
│   ├── database/      IndexDB (idb wrapper bound to a store)
│   ├── taskManager/   TaskService + TaskStore
│   ├── configuration/ SettingsService + SettingsStore
│   └── modal/         ModalService (external modal store)
├── utils/             Button, Input, TextArea, Select, SVG icons, CurrentDate
├── customHooks/       KeyEventHandler
├── constants/         Date constants
├── interfaces/        ...
└── img/               default background
```

## Getting started

Requirements: **Node.js 18/20 LTS** and npm.

```bash
git clone https://github.com/ProgramsAreNotWorking/otaku-task-list.git
cd otaku-task-list
npm install
npm start          # development server → http://localhost:3000
```

Production build:

```bash
npm run build      # outputs build/ ready to deploy
npm test           # Jest runner (watch mode)
```

The build expects to be served from `/otaku-task-list/` (the `homepage` field in
`package.json`); adjust it if you deploy to a different path.

## How to use the app

1. **Create a task** — click the blue `+` button next to the search bar. Fill in
   name, description and date, check *Finished* if it is already done, then
   **Create**.
2. **Edit a task** — click the task card to open the same form pre-filled; change
   anything and press **Edit**.
3. **Delete a task** — open the card and press **Delete**, or use the form's
   reset/delete action.
4. **Finish / reopen a task** — click the checkbox on the card; the state is
   saved to IndexedDB immediately.
5. **Search** — type in the search bar to filter by name as you type (clear it to
   see everything again); `Ctrl + L` focuses it.
6. **Change your name and background** — open the gear icon (top right), pick a
   username and an image file, then **Save**. The greeting and the background
   update instantly and persist across reloads.

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml` (Node 20, `npm run build`,
`actions/deploy-pages`) and publish the build to GitHub Pages at
`https://programsarenotworking.github.io/otaku-task-list/`. The workflow can also
be triggered manually from the Actions tab.

## Author

Pedro Junior — [github.com/ProgramsAreNotWorking](https://github.com/ProgramsAreNotWorking)
