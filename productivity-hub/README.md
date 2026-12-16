# Momentum — Productivity Hub

A beginner-friendly team project built with HTML, CSS and vanilla JavaScript. No framework, package manager, server or database is required.

## Run locally
1. Download or clone this repository.
2. Open the `productivity-hub` folder in VS Code.
3. Open `index.html` in a browser (or use the VS Code Live Server extension if you already have it).
4. Tasks, notes and theme preference are stored in the browser's localStorage.

## Team feature ownership

| Member | Feature | Files owned | Branch |
|---|---|---|---|
| Amir | Dashboard UI and statistics | `js/home.js`, `css/home.css` | `feature/home-ui` |
| Masuma | Add, delete and filter tasks | `js/task-manager.js`, `css/tasks.css` | `feature/task-manager` |
| Johar | Completion and progress ring | `js/task-status.js`, `css/status.css` | `feature/task-status` |
| Mehek | Daily notes and auto-save | `js/notes.js`, `css/notes.css` | `feature/daily-notes` |
| Kajal | Dark/light theme | `js/theme.js`, `css/theme.css` | `feature/dark-mode` |

The shared `index.html` already loads all feature files. Each teammate should work only in their owned files to reduce merge conflicts. Avoid editing `index.html`, `js/app.js` or another teammate's files unless the team agrees.

## GitHub collaboration workflow

### 1. One person creates the GitHub repository
Create an empty repository named `productivity-hub` on GitHub. Do not initialize it with a README if you already have this project folder and README.

In the project folder, run:

```bash
git init
git branch -M main
git add .
git commit -m "Add Productivity Hub starter project"
git remote add origin https://github.com/YOUR-USERNAME/productivity-hub.git
git push -u origin main
```

Replace `YOUR-USERNAME` with the repository owner's GitHub username.

### 2. Add the four other teammates
On GitHub, open the repository → **Settings** → **Collaborators** (or **Collaborators and teams**) → **Add people**. Invite the other four GitHub usernames. They must accept the invitation.

### 3. Every teammate clones the same repository
Each teammate runs:

```bash
git clone https://github.com/OWNER-USERNAME/productivity-hub.git
cd productivity-hub
```

Replace `OWNER-USERNAME` with the repository owner's username.

### 4. Create your own branch
Use the branch assigned to you:

```bash
git checkout -b feature/home-ui
```

Replace `feature/home-ui` with your assigned branch name. Before starting work, get the latest main:

```bash
git checkout main
git pull origin main
git checkout -b feature/YOUR-FEATURE
```

### 5. Commit and push your feature
After editing only your owned files:

```bash
git add .
git commit -m "Build dashboard homepage"
git push -u origin feature/home-ui
```

Use your own branch name and a commit message describing your work.

### 6. Create a Pull Request
1. Open the repository on GitHub.
2. Select **Compare & pull request** (or go to Pull requests → New pull request).
3. Set **base** to `main` and **compare** to your feature branch.
4. Add a short description and create the pull request.
5. Ask a teammate to review it, then merge it into `main`.

Repeat for all five feature branches.

### 7. Update your local main after merges
After a pull request is merged:

```bash
git checkout main
git pull origin main
```

To bring the updated main into an existing feature branch:

```bash
git checkout feature/YOUR-FEATURE
git merge main
```

## Important Git notes
- A branch is a separate line of work; it does not automatically appear in `main`.
- Push your branch before opening a pull request.
- Merge a pull request only after checking the changes.
- If two people edit the same file, Git may report a merge conflict. This starter project separates feature files to reduce that risk.
- Never share your GitHub password or personal access token with teammates.
- If Git asks for your identity, set it once on your computer:

```bash
git config --global user.name "Your Name"
git config --global user.email "YOUR_GITHUB_NOREPLY_EMAIL"
```

## Browser storage
Tasks, notes and theme are saved using localStorage in the current browser profile. They are not synced between different teammates' computers.
