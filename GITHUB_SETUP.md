# GitHub Setup Guide

Follow these steps to get your project on GitHub and ready for submission.

## Step 1: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Fill in the details:
   - **Repository name**: `stellar-white-belt` (or your preferred name)
   - **Description**: "Stellar Payment Hub - White Belt Challenge submission for Stellar Bootcamp. A full-featured dApp for sending XLM on testnet with wallet integration, balance display, and transaction history."
   - **Visibility**: Public ✅ (Required for submission)
   - **Do NOT initialize with**: README, .gitignore, or license (we already have these)
3. Click "Create repository"
4. **Copy the repository URL** (looks like: `https://github.com/yourusername/stellar-white-belt.git`)

## Step 2: Initialize Git Locally

Open your terminal in the project directory and run:

```bash
cd /Users/h/CODES/stellarbootcamp/stellar-white-belt

# Initialize git repository
git init

# Add all files
git add .

# Create first commit
git commit -m "🚀 Initial commit - Stellar White Belt submission

- Implemented Freighter wallet integration
- Added XLM balance display
- Created send payment functionality
- Built transaction history viewer
- Responsive UI with Tailwind CSS
- Comprehensive documentation"

# Set main as default branch
git branch -M main
```

## Step 3: Connect to GitHub

Replace `<your-repo-url>` with the URL you copied in Step 1:

```bash
# Add remote repository
git remote add origin <your-repo-url>

# Example:
# git remote add origin https://github.com/yourusername/stellar-white-belt.git

# Push to GitHub
git push -u origin main
```

## Step 4: Verify on GitHub

1. Go to your repository URL on GitHub
2. Verify all files are there
3. Check that README.md displays correctly
4. Ensure all documentation files are visible

## Step 5: Add Repository Topics (Optional but Recommended)

1. On your GitHub repository page, click "⚙️ Settings" or find "About" section
2. Click "⚙️" next to the description
3. Add topics:
   - `stellar`
   - `stellar-network`
   - `blockchain`
   - `dapp`
   - `web3`
   - `freighter`
   - `stellar-sdk`
   - `react`
   - `typescript`
   - `vite`
   - `tailwindcss`
4. Update website field with your deployed URL (after deployment)

## Common Issues

### "Permission denied (publickey)"

You need to set up SSH keys. Alternative: Use HTTPS URL with your GitHub credentials.

```bash
# Use HTTPS instead
git remote set-url origin https://github.com/yourusername/stellar-white-belt.git
```

### "Repository not found"

Make sure:
- The repository URL is correct
- The repository is created on GitHub
- You're logged into the correct GitHub account

### "Remote origin already exists"

```bash
# Remove existing origin
git remote remove origin

# Add correct origin
git remote add origin <your-repo-url>
```

## Making Updates

After making changes to your code:

```bash
# Stage changes
git add .

# Commit with descriptive message
git commit -m "Your commit message"

# Push to GitHub
git push
```

## Example: Good Commit Messages

```bash
git commit -m "✨ Add transaction memo support"
git commit -m "🐛 Fix balance refresh issue"
git commit -m "📝 Update README with deployment URL"
git commit -m "🎨 Improve mobile responsiveness"
git commit -m "♻️ Refactor wallet context logic"
git commit -m "📸 Add screenshots to README"
```

## Before Submission

Ensure your GitHub repository has:
- [x] All source code files
- [x] README.md with complete documentation
- [x] Screenshots in the `screenshots/` folder
- [x] All additional documentation files
- [x] package.json and lock files
- [x] Build configuration files
- [x] .gitignore file

## Repository Description Template

Use this for your GitHub repository description:

```
Stellar Payment Hub - A modern dApp for sending XLM on Stellar testnet. Features: Freighter wallet integration, real-time balance display, transaction sending, and history tracking. Built with React, TypeScript, and Tailwind CSS for the Stellar Bootcamp White Belt Challenge.
```

## README Badges (Optional Enhancement)

Add these to the top of your README.md for a professional look:

```markdown
![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Stellar](https://img.shields.io/badge/Stellar-Testnet-purple)
![React](https://img.shields.io/badge/React-19-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6)
```

## After Deployment

Update your repository with the live URL:

1. Edit README.md
2. Replace `[Insert your deployed app URL here]` with your actual URL
3. Commit and push:

```bash
git add README.md
git commit -m "📝 Add deployed app URL to README"
git push
```

## Final Checks

Before submitting:
- [ ] Repository is public
- [ ] README displays correctly on GitHub
- [ ] All files are committed
- [ ] No sensitive information (private keys, env vars with secrets)
- [ ] Screenshots are visible
- [ ] Links in README work
- [ ] Repository URL works when opened in incognito/private mode

---

**You're ready to submit! 🎉**

Copy your GitHub repository URL and submit it through the Stellar Bootcamp submission form.
