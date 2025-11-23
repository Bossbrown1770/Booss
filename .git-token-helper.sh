#!/bin/bash
# Helper script to securely store GitHub token
# Usage: ./store-github-token.sh YOUR_TOKEN

if [ -z "$1" ]; then
    echo "Usage: ./store-github-token.sh YOUR_GITHUB_TOKEN"
    exit 1
fi

TOKEN="$1"
CREDENTIALS_FILE="$HOME/.config/git/credentials"

# Create directory if it doesn't exist
mkdir -p "$HOME/.config/git"

# Store token in credentials file
echo "https://${TOKEN}@github.com" > "$CREDENTIALS_FILE"
chmod 600 "$CREDENTIALS_FILE"

echo "GitHub token stored securely in: $CREDENTIALS_FILE"
echo "You can now push to GitHub without entering credentials."

