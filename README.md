# 🦷 Study Quest

A fun study site for dental school: flashcards that use spaced repetition, a day-by-day plan, a speed round, a true/false lightning round, matching games, a practice quiz, a boss battle, study songs and mnemonics.

Progress (XP, streak, mastered cards, mistakes) is saved in the browser on each device.

## Files
| File | What it is |
|---|---|
| `index.html` | The page |
| `styles.css` | The look |
| `app.js` | All the games and logic, which you never need to edit |
| `weeks.js` | **The study content.** This is the only file that changes each week |

---

## Option A — Host free on GitHub Pages (about 5 minutes)
1. Go to github.com → **New repository** → name it `study-quest` → **Public** → Create.
2. Click **"uploading an existing file"** → drag in all 4 files → **Commit changes**.
3. Go to **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main` / `(root)` → **Save**.
4. After about 1 minute your site is live at `https://YOUR-USERNAME.github.io/study-quest/`

**To use your own domain** (e.g. `study.yourdomain.com`): Settings → Pages → Custom domain → type it in → Save.
Then at your DNS provider, add a **CNAME** record: `study` → `YOUR-USERNAME.github.io`.

## Option B — Host on your own domain/server
Upload the 4 files to any folder (e.g. `/study/`) using FTP or cPanel File Manager. That's it, because the site needs no database or server code.

---

## Adding each new week
1. Send Claude the week's notes (paste them, share a ChatGPT link, or upload slides/PDFs) and say *"add this week to Study Quest."*
2. Claude gives you a new block (or a full updated `weeks.js`).
3. On GitHub: open `weeks.js` → ✏️ edit → paste the new week at the **top** of the list (right after `window.STUDY_WEEKS = [`) → Commit.
4. Refresh the site. The newest week shows first, and older weeks stay in a dropdown for review before finals.

Optional: set `examDate: "2026-12-11"` in a week to show an exam countdown.
