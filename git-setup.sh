#!/bin/bash
# Git setup script for workshop-scorekeeper

echo "Setting up git repository..."

# Initialize git repo
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Workshop Scorekeeper

- Simple standalone score tracking app for workshops
- Flask backend serves static files
- Pure JavaScript frontend with client-side state
- Optimized for screen sharing and presentations
- No database or persistence required"

# Add GitHub remote (replace 'sfurlong' with your actual username if different)
git remote add origin https://github.com/sfurlong/workshop-scorekeeper.git

# Push to GitHub
git branch -M main
git push -u origin main

echo "Repository pushed to GitHub!"
echo "Visit: https://github.com/sfurlong/workshop-scorekeeper"