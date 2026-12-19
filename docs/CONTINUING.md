# Continue on your personal Mac

This guide transfers the project context with the code. Start with the [project plan](../PROJECT_PLAN.md), [specification index](specs/README.md) and [assistant instructions](../AGENTS.md).

## Before moving

The full workspace is in the public personal repository `mathiasbergqvist/starting-xi`. Include the root docs, `AGENTS.md`, `.gitignore`, both `.npmrc` files and the application lockfile. Keep generated dependencies, build output and local environment files out of the commit.

Git was initialized at the workspace root. The `v0.1.0` baseline tag and its push were verified against `main` commit `b99a5c9`. The personal SSH remote is `git@github.com:mathiasbergqvist/starting-xi.git`. Milestone 2 work is on `codex/milestone-2-foundation`; inspect the local branch and commits before continuing or pushing.

On the personal Mac, verify the existing commit-author identity and remote before making new commits:

```sh
git config user.name
git config user.email
git remote -v
git status --short --untracked-files=all
```

## On the personal Mac

Install Git and Node.js `24.23.0` LTS. The repository pins this in `.nvmrc`; use npm `12.2.3`, which is pinned in the application `package.json` and CI workflow. npm 12 is installed explicitly because Node 24.23.0 bundles an earlier npm 11 release.

Clone the entire personal repository:

```sh
git clone https://github.com/mathiasbergqvist/starting-xi.git
cd starting-xi
git remote -v
cd starting-xi
nvm use 24.23.0
node --version
npm --version
npm install --global npm@12.2.3
npm --version
npm config get registry
npm ci
npm run check:dependencies
npm run format:check
npm run lint
npm run typecheck
npm test
npx playwright install chromium
npm run test:e2e
npm run build
npm run dev
```

The registry should be `https://registry.npmjs.org/`. Open the local URL printed by Next.js. Try correct player, manager and stadium guesses, a wrong guess, the three-mistake cutoff and restarting. The current version needs no environment file or football API key. Google Fonts load when available; the interface has system-font fallbacks.

The Milestone 1 quality workflow and GitHub required status check passed. Milestone 2 passed its clean install, quality checks, desktop/mobile browser suite and production build locally on 19 December 2026. Its GitHub CI run remains pending a pull request.

## Resume milestone 1

Milestone 1 is complete and tagged `v0.1.0`. Milestone 2 selected Next.js App Router and the 13-target rules, implemented the server foundation and passed local verification. Open a pull request to run GitHub CI. Vercel, a live football API and persistence are later milestones. Resume from the actual repository state rather than treating them as already configured.

## Starter prompt for a fresh coding chat

> Read AGENTS.md, README.md, PROJECT_PLAN.md and docs/specs/README.md, then the relevant product, architecture and data specs. Inspect the working tree, Git remote and workflows. Continue Milestone 2 on the existing feature branch: Next.js App Router is selected, and each team quiz includes 11 players, the manager and home stadium. Preserve the visual design, public-npm independence and documented scoring rules. Keep live provider, hosting and scoreboard decisions open. Verify every completion item and update docs with evidence. The application is in starting-xi/ and root config/docs are required.

## Decisions carried forward

- Public personal repository named `starting-xi`.
- Bright sports design; curated strongest XI assuming everyone is fit.
- Select a player, manager or stadium and type a name, with bounded typo tolerance.
- Thirteen targets share three mistakes; a wrong answer reveals and locks that target.
- All external accounts and credentials must be personal to this project.
- Next.js App Router is selected; API provider and scoreboard details are undecided.
- A repository license has not yet been selected.
