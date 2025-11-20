#!/bin/bash

# Check if commit message is passed as argument
if [ -n "$1" ]; then
  message="$1"
else
  read -p "Enter commit message: " message
fi

if [ -z "$message" ]; then
  echo "❌ Commit message cannot be empty."
  exit 1
fi

git add .
git commit --no-verify -m "$message"
git push --no-verify origin HEAD

echo "✅ Changes pushed!"
# chmod +x lazyCommit.sh