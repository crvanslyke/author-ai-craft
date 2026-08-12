# Sync the current site to a GitHub repository

## Goal
Back up the current Lovable project code to a GitHub repository and enable two-way sync so future edits can be tracked and collaborated on.

## How this works in Lovable
Lovable has a built-in GitHub integration. It does not require writing code or using a script. Once connected, Lovable pushes the project code to a GitHub repo and keeps it in sync automatically.

## Step-by-step plan

1. **Open the GitHub connect flow**
   - In the Lovable editor, click the **Plus (+)** menu in the chat input (bottom left).
   - Select **GitHub → Connect project**.

2. **Authorize Lovable on GitHub**
   - Approve the Lovable GitHub App.
   - Choose the GitHub account or organization where the repo should live.

3. **Create the repository**
   - Click **Create Repository** in Lovable.
   - Lovable will generate a new repo and push the current project code to it.

4. **Verify the sync**
   - Open the new GitHub repository.
   - Confirm the files match the current project (React components, pages, config, etc.).
   - Make a small test edit in Lovable and confirm it appears in GitHub, or vice versa.

## What I will do vs. what you need to do
- **You:** Run the GitHub connect flow in the Lovable UI and authorize the app.
- **I:** Once the repo exists, I can help with any code changes, branch setup, or CI/CD workflows you want to add.

## Expected outcome
The full project codebase is backed up to GitHub with live two-way sync, so you have version history, collaboration, and an easy escape hatch if you ever want to self-host.
