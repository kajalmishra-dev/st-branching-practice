# Productivity Hub — Team Git Practice

A small team project for practicing Git and GitHub collaboration with HTML, CSS, and JavaScript.

## Project features

- **Dashboard** — homepage and productivity statistics
- **Task Manager** — add, delete, and filter tasks
- **Task Status** — mark tasks complete and view progress
- **Daily Notes** — write and save daily notes in the browser
- **Dark/Light Mode** — switch themes; the selected theme is saved in local storage

## Tech stack

- HTML
- CSS
- Vanilla JavaScript
- Browser localStorage

No framework, backend, or database is required.

## Team feature ownership

| Contributor | Feature | Working branch |
|---|---|---|
| Amir | Dashboard homepage and statistics | `home-ui` |
| Masuma | Task Manager | `task-manager` |
| Johar | Task completion and progress | `task-status` |
| Mehek | Daily Notes | `daily-notes` |
| Kajal | Dark/Light Mode | `dark-mode` |

## Branch roles

- **`main`** — stable, integrated version of the project.
- **`developer`** — shared integration branch where completed work is brought together and tested.
- **Feature branches** — short-lived branches for individual pieces of work, such as `home-ui`, `task-manager`, `task-status`, `daily-notes`, and `dark-mode`.
- **Optional `feature` integration branch** — can be used as an additional staging layer when the team wants to collect several sub-features before sending a larger feature set to `developer`.

## Workflow used in this practice run

For this exercise, each contributor worked on an individual feature branch and opened a Pull Request directly into `developer`. After the team’s changes were integrated and checked, a final Pull Request from `developer` to `main` was merged.

```text
home-ui -----------┐
task-manager ------┤
task-status -------┼──> developer ───> main
daily-notes -------┤
dark-mode ---------┘
```

This was a valid, simplified team workflow. The team did not route the individual branches through the separate `feature` branch in this practice run.

## Suggested layered workflow for future practice

If the team wants to practice an extra integration layer, use `feature` as a shared staging branch:

1. Create each sub-feature branch from the agreed starting branch.
2. Open a Pull Request from each sub-feature branch into `feature`.
3. Test the combined work on `feature`.
4. Open a Pull Request from `feature` into `developer`.
5. Test the integrated project on `developer`.
6. Open a final Pull Request from `developer` into `main`.

```text
home-ui -----------┐
task-manager ------┤
task-status -------┼──> feature ───> developer ───> main
daily-notes -------┤
dark-mode ---------┘
```

The extra `feature` branch is optional. Use it when the team benefits from a separate staging/review step; otherwise, individual feature branches can go directly into `developer`.

## Run the project locally

1. Clone the repository.
2. Open the project folder.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.

## Notes

- Keep each Pull Request focused on the files and behavior for that feature.
- Pull the latest target branch before starting new work.
- Resolve conflicts carefully and test the combined project before merging.
- Do not commit passwords, tokens, or other secrets.
