# Task Manager (AngularJS)

A small AngularJS (1.x) task manager built with `controllerAs` syntax, following
John Papa's AngularJS Style Guide. No build step, no dependencies beyond
AngularJS itself.

## Features

- **Persistence** — tasks are saved to `localStorage` and survive page refreshes.
- **Filtering** — toggle between All / Active / Completed views.
- **Validation** — the add-task form rejects empty or whitespace-only input,
  both in the template and defensively in the controller.

## File structure

```
index.html                   Markup + inline minimal CSS
app.module.js                Sole angular.module('taskManagerApp', []) definition
task-storage.service.js      localStorage read/write, isolated from the controller
task-list.controller.js      TaskListController (controllerAs: vm)
```

Load order in `index.html` matters: `app.module.js` must load first, since the
service and controller both retrieve the module by name (no second argument).

## Running it

No build tools required.

1. Keep all four files in the same folder.
2. Open `index.html` directly in a browser, or serve the folder with any
   static server, e.g.:
   ```bash
   npx serve .
   ```

## Architecture notes

- **`taskStorageService`** wraps `window.localStorage` so nothing else in the
  app touches it directly. Swapping this for a real backend API later means
  changing one file, not the controller.
- **`TaskListController`** exposes its public API (state + methods) at the
  top of the function body, per the style guide's "public API up top"
  convention, so the controller reads like a table of contents.
- **Filtering** is a controller method (`vm.filteredTasks()`) rather than
  Angular's built-in `filter` filter in the template, which keeps the logic
  unit-testable and predictable across digest cycles.
- Each task is stored as `{ id, title, completed, createdAt }`; `id` is
  generated client-side so `ng-repeat` can `track by task.id` instead of
  re-rendering the whole list on every change.

## Known limitations / next steps

- No "Clear completed" bulk action yet.
- No inline editing of existing task titles.
- No automated tests included — logic is isolated into the service/controller
  specifically to make adding Jasmine/Karma tests straightforward later.
