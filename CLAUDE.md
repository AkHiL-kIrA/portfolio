# ksaiakhil.in — portfolio site

Plain HTML/CSS/JS on GitHub Pages (repo AkHiL-kIrA/portfolio, branch main).
`git push` publishes in about a minute. Domain DNS is at Hostinger.

## Owner
Sai Akhil. Keep instructions short: small steps, a clear "start here", and checklists.

## Design workflow (use the agents in .claude/agents)
1. **design-director** writes `.design/PLAN.md`. Show the owner a short
   summary and wait for approval.
2. **effects-builder** builds the approved plan.
3. **design-critic** screenshots the result and writes `.design/REVIEW.md`.
4. If the verdict is "fix first": effects-builder fixes, design-critic
   checks again. Stop after 2 rounds and ask the owner.
5. Owner looks at the page (`start index.html`), then commit and push.

Never commit or push without the owner's OK.

## Screenshots
`bash .design/shoot.sh [page] [name]` → `.design/shots/<name>-desktop.png`
and `<name>-phone.png` (headless Edge; phone view uses `.design/phone.html`).
shoot.sh uses virtual time (animations barely run) and lays the page out
smaller than it captures, so canvas-placed labels look misplaced. Check
animation and hub labels with real-time DevTools runs, not shoot.sh shots.

## Skills
`.claude/skills/` holds frontend-design, gsap-*, threejs-* (sources in
`.claude/skills/SOURCES.md`).
