# Git setup script for greeting project
# Run: .\setup-git.ps1

$ErrorActionPreference = "Stop"

Write-Host "=== Git Setup for Greeting Project ===" -ForegroundColor Cyan

# Check if Git is installed
try {
    $gitVersion = git --version
    Write-Host "Found: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Git is not installed or not in PATH." -ForegroundColor Red
    Write-Host "Install from: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}

# Initialize if needed
if (-not (Test-Path ".git")) {
    git init
    Write-Host "Initialized Git repository." -ForegroundColor Green
} else {
    Write-Host "Git already initialized." -ForegroundColor Yellow
}

# Stage and commit
git add .
$status = git status --short
if ($status) {
    git commit -m "Initial commit: Greeting web app with confetti, party popper, and glowing burst animations"
    Write-Host "Created initial commit." -ForegroundColor Green
} else {
    Write-Host "Nothing to commit (all changes already committed)." -ForegroundColor Yellow
}

# Add remote
$remote = git remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0) {
    git remote add origin https://github.com/kodlipratika/greeting-app1.git
    Write-Host "Added remote origin." -ForegroundColor Green
} else {
    Write-Host "Remote origin already exists: $remote" -ForegroundColor Yellow
}

# Ensure main branch
git branch -M main

Write-Host "`n=== Ready to push ===" -ForegroundColor Cyan
Write-Host "Run: git push -u origin main" -ForegroundColor White
Write-Host "`nIf authentication is required, see GIT_SETUP.md for step-by-step instructions." -ForegroundColor Gray
