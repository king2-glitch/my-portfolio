# Portfolio Deployment and Git Workflow

## 1. Project Overview

My portfolio is built using:

- **React** - Frontend library
- **Vite** - Development server and build tool
- **Tailwind CSS** - Styling
- **Git** - Version control
- **GitHub** - Remote repository for storing my source code
- **Vercel** - Hosting and automatic deployment

### Online Resources

- GitHub Repository: https://github.com/king2-glitch/my-portfolio
- Vercel: https://vercel.com/
- GitHub: https://github.com/

---

## 2. What We Did

### Step 1: Created a GitHub Repository

Created a public repository named:

`my-portfolio`

Repository URL:

https://github.com/king2-glitch/my-portfolio

### Step 2: Initialized Git Locally

Opened PowerShell inside the project folder:

```powershell
cd "C:\Users\Winston\Documents\programming\my-portfolio"
```

Initialized Git:

```bash
git init
```

Added project files:

```bash
git add .
```

Created the first commit:

```bash
git commit -m "Initial portfolio"
```

Renamed the branch to `main`:

```bash
git branch -M main
```

Connected the local project to GitHub:

```bash
git remote add origin https://github.com/king2-glitch/my-portfolio.git
```

Uploaded the project:

```bash
git push -u origin main
```

**Result:** Successfully uploaded the project to GitHub.

### Step 3: Configured GitHub Authentication

Installed GitHub CLI and authenticated through the browser.

Installation:

```powershell
winget install --id GitHub.cli
```

Authentication:

```bash
gh auth login
```

Checked authentication:

```bash
gh auth status
```

This allows Git to authenticate when communicating with GitHub.

### Step 4: Deployed Using Vercel

1. Opened https://vercel.com/
2. Signed in using GitHub.
3. Imported the `my-portfolio` repository.
4. Configured the project:

| Setting | Value |
|---|---|
| Framework | Vite |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

5. Clicked **Deploy**.

**Result:** Vercel built and hosted the portfolio online.

---

## 3. My Workflow From Now On

Whenever I want to update my portfolio:

### Step 1: Open the project

```powershell
cd "C:\Users\Winston\Documents\programming\my-portfolio"
```

### Step 2: Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

`http://localhost:5173`

### Step 3: Develop

- Edit React components.
- Update Tailwind CSS styles.
- Add new sections.
- Improve responsiveness.
- Test the website locally.

Vite automatically updates the browser when I save changes.

### Step 4: Test the production build

Before uploading changes, run:

```bash
npm run build
```

This checks whether Vite can successfully build the project.

### Step 5: Upload changes to GitHub

When satisfied with the changes:

```bash
git add .
```

Stage all modified and new files.

```bash
git commit -m "Describe my changes"
```

Save the changes as a Git commit.

Example:

```bash
git commit -m "Improve hero section and navbar"
```

Upload the commit:

```bash
git push
```

### Step 6: Automatic Deployment

After pushing to GitHub:

1. GitHub receives the updated source code.
2. Vercel detects the new commit.
3. Vercel runs the build process.
4. Vercel deploys the updated website.

I do not need to manually upload files to Vercel.

---

## 4. Important Git Commands

| Command | Purpose |
|---|---|
| `git status` | Check modified and untracked files |
| `git add .` | Stage all changes |
| `git add filename` | Stage a specific file |
| `git commit -m "message"` | Save a commit |
| `git push` | Upload commits to GitHub |
| `git pull` | Download and integrate remote changes |
| `git log --oneline` | View commit history |
| `git remote -v` | Check connected remote repositories |
| `git branch` | View local branches |

### Commands I Will Use Most Often

```bash
git status
git add .
git commit -m "Update portfolio"
git push
```

---

## 5. Important Things to Remember

- GitHub stores my source code.
- Vercel hosts my deployed website.
- My computer does not need to remain on for the website to work.
- Saving files in VS Code does not automatically update the public website.
- I must commit and push changes to trigger automatic deployment.
- I should test using `npm run build` before pushing.
- Never commit passwords, API keys, or private credentials.
- Keep `node_modules` and generated build files out of Git using `.gitignore`.

### Understanding the Workflow

```text
VS Code
   |
   | Edit and save code
   v
Local Project
   |
   | git add .
   | git commit
   | git push
   v
GitHub Repository
   |
   | Automatic deployment
   v
Vercel
   |
   | Build and host
   v
Public Portfolio Website
```

**My development cycle:**

Plan → Code → Test → Build → Commit → Push → Deploy → Verify
