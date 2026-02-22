# Git Setup & Push to GitHub

Follow these steps to initialize Git, commit your code, and push to [github.com/kodlipratika/greeting-app1](https://github.com/kodlipratika/greeting-app1).

---

## Prerequisites

### 1. Install Git (if not already installed)

Download and install from: **https://git-scm.com/download/win**

After installation, **restart your terminal** (or Cursor) so Git is in your PATH.

---

## Step 1: Initialize and Commit

Open a terminal in the project folder (`c:\Users\DELL\greet`) and run:

```powershell
cd c:\Users\DELL\greet

# Initialize Git
git init

# Stage all files
git add .

# Create first commit
git commit -m "Initial commit: Greeting web app with confetti, party popper, and glowing burst animations"
```

---

## Step 2: Connect to GitHub Remote

```powershell
git remote add origin https://github.com/kodlipratika/greeting-app1.git
```

---

## Step 3: Push to main Branch

```powershell
git branch -M main
git push -u origin main
```

---

## Step 4: Authentication (if prompted)

When you run `git push`, GitHub will ask for authentication. Use one of these methods:

### Option A: GitHub CLI (recommended)

1. Install: **https://cli.github.com/**
2. Run: `gh auth login`
3. Follow the prompts to sign in with your browser
4. Then run `git push -u origin main` again

### Option B: Personal Access Token (HTTPS)

1. Go to **GitHub.com** → **Settings** → **Developer settings** → **Personal access tokens** → **Tokens (classic)**
2. Click **Generate new token (classic)**
3. Name it (e.g. "greet-project"), check the **repo** scope, and generate
4. **Copy the token** (you won't see it again)
5. When `git push` asks for credentials:
   - **Username:** your GitHub username (`kodlipratika`)
   - **Password:** paste the **token** (not your GitHub password)

### Option C: SSH Key

1. Generate a key: `ssh-keygen -t ed25519 -C "your_email@example.com"`
2. Add it to ssh-agent: `ssh-add ~/.ssh/id_ed25519`
3. Copy the public key: `cat ~/.ssh/id_ed25519.pub` (or view the `.pub` file)
4. GitHub → **Settings** → **SSH and GPG keys** → **New SSH key** → paste
5. Use SSH URL instead:  
   `git remote set-url origin git@github.com:kodlipratika/greeting-app1.git`  
   Then: `git push -u origin main`

---

## Quick Reference (all commands in order)

```powershell
cd c:\Users\DELL\greet
git init
git add .
git commit -m "Initial commit: Greeting web app with confetti, party popper, and glowing burst animations"
git remote add origin https://github.com/kodlipratika/greeting-app1.git
git branch -M main
git push -u origin main
```

---

## Troubleshooting

- **"fatal: not a git repository"** → Run `git init` first
- **"remote origin already exists"** → Run `git remote remove origin` then add again
- **"failed to push"** → Check your internet connection and authentication
- **"Permission denied"** → Use a Personal Access Token or SSH key (see Step 4)
