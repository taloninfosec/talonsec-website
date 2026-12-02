# Contributing content (for team members)

You don't need to install anything. Everything happens on github.com in a browser.

## How publishing works (30-second version)

```
You write a Markdown file  →  you open a Pull Request  →  an editor approves it
→  it merges to main  →  the site rebuilds automatically  →  live in ~2 minutes
```

Nobody pushes directly to `main`. The review step protects the site's quality and
keeps us honest about what we publish.

---

## Path A — Browser only (recommended for most members)

1. **Sign in to GitHub** and open the team repository.
2. Go to `templates/` and open the file for what you're writing
   (`writeup-template.mdx`, `research-template.mdx`, `member-template.md`).
   Copy its contents.
3. Go to the matching folder — `src/content/writeups/en/` for a CTF writeup,
   `src/content/research/en/` for research, `src/content/members/` for your profile.
4. Click **Add file → Create new file**. Name it like the template says
   (`my-challenge.mdx` — this becomes the URL).
5. **Paste the template and fill it in.** The top block (between the `---` lines)
   is metadata; everything below is your article in normal Markdown.
6. **Images:** don't paste screenshots into the text editor. Instead, in the same
   PR, upload files to `public/images/writeups/my-challenge/` (drag & drop in the
   GitHub file tree), then reference them: `![alt text](/images/writeups/my-challenge/pic.png)`
7. At the bottom, choose **"Commit new file to a new branch"** and click
   **Propose changes** — this opens your Pull Request.
8. **Set `draft: true`** in the frontmatter if it's not ready for the public yet.
9. Ask an editor (repo maintainer role) to review. After approval and merge, the
   site updates automatically. Check your post on the live site.

## Path B — Local Git (for members who already use Git)

```bash
git clone git@github.com:talonsec/talonsec-website.git
cd talonsec-website
cp templates/writeup-template.mdx src/content/writeups/en/my-challenge.mdx
$EDITOR src/content/writeups/en/my-challenge.mdx

# Optional: preview locally (requires Node 22+)
npm install && npm run dev     # localhost:4321, live reload

git checkout -b writeup/my-challenge
git add . && git commit -m "writeup: my-challenge"
git push -u origin writeup/my-challenge
# then open the Pull Request on github.com
```

---

## Content rules (enforced by review, some by the build)

- **Schema is strict.** `category` must be exactly one of
  `web / pwn / crypto / forensics / osint / misc`; difficulty is
  `easy / medium / hard / insane`. A typo fails the build — that's intentional.
- **Never publish:** credentials, private data, flags from events that forbid it,
  or vulnerability details for unpatched systems. Research posts state their
  `disclosureStatus` — when in doubt, ask an editor.
- **Write the "Root Cause" and "Lessons Learned" sections.** A wall of terminal
  output is not a writeup; the teaching part is what we publish for.
- Dead ends belong in the writeup — include what didn't work.
- Write for a peer, not for applause.

## Translating (optional)

Posts are English by default. To add a Vietnamese version, copy your file into
`src/content/writeups/vi/` (same file name) and give **both files the same
`translationKey`** line in the frontmatter — the pages link each other
automatically. VI readers still see English-only posts (badged `EN`), so
translation is never blocking.

## Questions

Ask in the team channel, or open an issue on the repo.
