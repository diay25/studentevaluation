# Group Presentation – Peer Evaluation

A static site (GitHub Pages) where students:

1. Enter their name and group number.
2. Pick any other group from a grid (their own group is locked/skipped) and score it on the 8 criteria (total 50).
3. Open **My overview** to see a criteria × groups table of the scores they entered during this visit, plus (after the deadline) the class median each group received.

Ratings are stored in a Google Sheet through a small Google Apps Script. GitHub Pages can only serve static files, so it needs this free backend to save anything.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole web app |
| `config.js` | Number of groups, group topics, backend URL, criteria |
| `backend/Code.gs` | Google Apps Script that saves ratings to a Sheet |

## Setup (about 10 minutes)

### 1. Google Sheet backend
1. Create a new Google Sheet (e.g. "Peer evaluation – responses").
2. **Extensions → Apps Script**. Delete the sample code and paste all of `backend/Code.gs`. Save.
3. **Deploy → New deployment** → type **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**, approve the permissions, and copy the **Web app URL** (ends in `/exec`).

Ratings appear in the `Ratings` tab: every entry is its own row with a timestamp, each criterion, the total, the comment and a **Status**. If the same name and group rate a group again, the earlier row stays but becomes `Replaced`; the new one is `Current`, and class medians use only `Current` rows. The page never shows grades from an earlier visit.

### 2. Configure the site
Edit `config.js`:
- `numGroups`: how many groups present (set to 11).
- `deadline`: after this time ratings can't be submitted or changed (set to Dec 8, 11:50 AM EST). The page locks itself, and `DEADLINE` in `Code.gs` makes the Sheet refuse late saves, so keep the two in sync.
- `groupLabels`: optional topics, e.g. `1: "Apple vs Samsung"`.
- `backendUrl`: paste the Web app URL.
- `showClassMedian`: the overview's "Class median" tab unlocks only after the deadline (the script also refuses to send medians before then). `false` hides the tab entirely; you still see everything in the Sheet.
- `classCode`: optional code students must type; set the same value in `CLASS_CODE` in `Code.gs` and redeploy.

### 3. Publish on GitHub Pages
1. Create a new public repository on GitHub, e.g. `peer-evaluation`.
2. Upload `index.html`, `config.js` (and optionally `README.md`, `backend/`).
3. Repository **Settings → Pages** → Source: **Deploy from a branch**, branch `main`, folder `/ (root)` → Save.
4. After about a minute the site is live at `https://<your-username>.github.io/peer-evaluation/`.

## Notes
- If you change `Code.gs` later, use **Deploy → Manage deployments → Edit → New version** so the same URL keeps working.
- Students are identified by the name they type (case-insensitive). There are no passwords, so anyone who knows a classmate's name and group could view or change that person's ratings. Use the class code, and check the Sheet's timestamps if something looks wrong.
- Without a `backendUrl` the site runs in demo mode and saves only in the current browser, which is handy for trying it out.
