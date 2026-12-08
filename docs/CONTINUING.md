# Continue on your personal Mac

This guide transfers the project context with the code. Start with the [project plan](../PROJECT_PLAN.md), [specification index](specs/README.md) and [assistant instructions](../AGENTS.md).

## Before moving

The full workspace is in the public personal repository `mathiasbergqvist/starting-xi`. Include the root docs, `AGENTS.md`, `.gitignore`, both `.npmrc` files and the application lockfile. Keep generated dependencies, build output and local environment files out of the commit.

Git was initialized at the workspace root on `main`; the initial commit `23676bf` and its push were verified on 8 December 2026. The current checkout uses the personal SSH remote `git@github.com:mathiasbergqvist/starting-xi.git`, and `origin/main` resolves to `3edc356`. This milestone's feature branch is `milestone-1`.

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

The registry should be `https://registry.npmjs.org/`. Open the local URL printed by Vite. Try a correct guess, a wrong guess, the three-mistake cutoff and restarting. The current version needs no environment file or football API key. Google Fonts load when available; the interface has system-font fallbacks.

The nine domain tests, dependency checks, formatting, lint, type-check, build, and desktop/mobile Chromium browser tests were verified locally on 8 December 2026. CI still needs its first GitHub run after the workflow is pushed.

## Resume milestone 1

Milestone 1's implementation is complete locally. Verify the feature branch and personal GitHub authentication, push the branch, open a pull request, and inspect its first CI run. The first remote run and required branch-protection check remain unverified.

Next.js remains proposed for milestone 2. Vercel, the football API and persistence are later milestones. Resume from the actual repository state rather than treating them as already configured.

## Starter prompt for a fresh coding chat

> Read AGENTS.md, README.md, PROJECT_PLAN.md and docs/specs/README.md, then the delivery spec. This is my independent personal football quiz project in the public starting-xi repository. Inspect the working tree, Git remote and existing workflows to establish what is already complete. Continue milestone 1: a portable development setup and GitHub Actions quality checks, preserving the existing game rules and public-npm independence. Keep proposed architecture/provider/scoreboard decisions marked open, and update the plan with verified progress. The application is in starting-xi/ and the repository root contains required configuration and docs.

## Decisions carried forward

- Public personal repository named `starting-xi`.
- Bright sports design; curated strongest XI assuming everyone is fit.
- Click a position and type a name, with bounded typo tolerance.
- Three shared mistakes; a wrong answer reveals and locks that position.
- All external accounts and credentials must be personal to this project.
- Next.js is recommended but unselected; API provider and scoreboard details are undecided.
- A repository license has not yet been selected.
