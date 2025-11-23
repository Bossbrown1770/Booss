# GitHub Token Storage

Your GitHub token is stored securely in: `~/.config/git/credentials`

This file is:
- ✅ Outside the repository (won't be committed)
- ✅ Protected with 600 permissions (only you can read/write)
- ✅ Used automatically by git for authentication

## To store your token:

Run this command (replace YOUR_TOKEN with your actual token):
```bash
./.git-token-helper.sh YOUR_TOKEN
```

Or manually add it:
```bash
echo "https://YOUR_TOKEN@github.com" > ~/.config/git/credentials
chmod 600 ~/.config/git/credentials
```

## To view your stored token location:

```bash
cat ~/.config/git/credentials
```

## Security Notes:

- This file is NOT in the repository (it's in your home directory)
- The file has restricted permissions (600 = read/write for owner only)
- Git will automatically use this for authentication
- Never share or commit this token!

