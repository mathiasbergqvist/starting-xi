# Continue on your personal Mac

This guide transfers the project context with the code. Start with the [project plan](../PROJECT_PLAN.md), [specification index](specs/README.md) and [assistant instructions](../AGENTS.md).

## Before moving

The user will push the full workspace to a public repository named `starting-xi` under their personal GitHub account. Include the root docs, `AGENTS.md`, `.gitignore`, both `.npmrc` files and the application lockfile. Keep generated dependencies, build output and local environment files out of the commit.

Git is initialized at the workspace root on branch `main`. The local `origin` is `https://github.com/mathiasbergqvist/starting-xi.git`. Review the file list and personal GitHub account before the initial commit and push. The push and personal Mac setup remain pending.

Before the initial commit, set a personal author identity locally for this repository and review the files to be included:

```sh
git config --local user.name "YOUR NAME"
git config --local user.email "YOUR PERSONAL COMMIT EMAIL"
git remote -v
git status --short --untracked-files=all
```

## On the personal Mac

Install Git and a current patched Node.js 24 LTS release with npm. Exact Node/npm pinning is part of milestone 1. Check the [supported Node.js releases](https://nodejs.org/en/about/previous-releases) when resuming later.

After the initial push, clone the entire personal repository:

```sh
git clone https://github.com/mathiasbergqvist/starting-xi.git
cd starting-xi
git remote -v
cd starting-xi
node --version
npm --version
npm config get registry
npm ci
npm run check:dependencies
npm test
npm run build
npm run dev
```

The registry should be `https://registry.npmjs.org/`. Open the local URL printed by Vite. Try a correct guess, a wrong guess, the three-mistake cutoff and restarting. The current version needs no environment file or football API key. Google Fonts load when available; the interface has system-font fallbacks.

The nine domain tests, dependency checks and production build last passed on the original machine on 8 December 2026. Run them again after cloning; a successful setup on the personal Mac has not yet been verified.

## Resume milestone 1

Once the repository is pushed and cloned, verify `origin` and mark the completed transfer items in the plan. Then implement the remaining milestone 1 work: runtime pinning, formatting, lint, explicit type checking, browser tests and GitHub Actions.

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
