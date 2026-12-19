# Delivery specification

Status: confirmed ownership constraints and planned requirements for [milestones 1 and 3](../../PROJECT_PLAN.md).

## Ownership and repository

- Repository name: `starting-xi` — confirmed.
- Visibility: public — confirmed.
- Owner: personal account `mathiasbergqvist`; configured origin `https://github.com/mathiasbergqvist/starting-xi.git`. The initial push to `main` was verified on 8 December 2026.
- Hosting: personal Vercel account, to be configured in milestone 3.
- Dependencies: public npm only. The project must install without company accounts, registries, credentials, VPN configuration or a pre-existing package cache.

Clone and transfer the entire repository. Application code remains in `starting-xi/`; the root contains the plan, specs, assistant instructions and a required `.npmrc`. A copy of the application subdirectory alone is incomplete.

The `private: true` field in `starting-xi/package.json` prevents npm package publication. It is compatible with a public GitHub repository.

## Pinned toolchain and verification commands

Use Node.js `26.15.1` LTS (pinned by the root `.nvmrc`) and npm `12.2.3` (pinned in `starting-xi/package.json` and installed explicitly in CI). Node 26.15.1 bundles npm 11.21.3; CI upgrades npm from public npm before checking the exact version. Both `.npmrc` files select `https://registry.npmjs.org/`. The prior `legacy-peer-deps=true` workaround was removed after testing the lockfile with npm 12.

The app's formatting, lint, type-check, unit-test, browser-test and build commands are:

Run from `starting-xi/`:

```sh
npm ci
npm run check:dependencies
npm run format:check
npm run lint
npm run typecheck
npm test
npx playwright install chromium
npm run test:e2e
npm run build
```

The source check requires both `.npmrc` files and validates public registry URLs and integrity metadata in the lockfile. Keep the lockfile tracked. The GitHub Actions workflow runs the checks on pull requests and pushes to `main` using the pinned toolchain and a Linux runner.

Runtime pinning was completed and verified as part of milestone 1. The application now uses Next.js App Router; deployment must run as a Node.js server so route handlers are available. See [Next.js deployment options](https://nextjs.org/docs/app/getting-started/deploying), [Node.js releases](https://nodejs.org/en/about/previous-releases) and [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/).

## Planned CI gate

GitHub Actions workflow files belong in `.github/workflows/` at the repository root. Set application command working directories and the dependency cache lockfile path to `starting-xi/` as appropriate.

Run on pull requests and pushes to `main`:

1. Install the selected Node/npm versions and run `npm ci`.
2. Check dependency sources and formatting.
3. Lint TypeScript/React code, including Hooks, accessibility and security rules.
4. Type-check and run the domain tests.
5. Build the production application.
6. Run a small deterministic browser suite covering the core round flow and a mobile viewport.

The workflow ran successfully on GitHub, and the `main` ruleset requires the quality status check. Required checks must fail on errors; do not make a failing gate appear successful with unconditional success or ignored exit codes.

ESLint includes `eslint-plugin-security`'s recommended flat config. Its rules report warnings for human review, as the plugin documents that its security heuristics can produce false positives.

The current React accessibility plugin version declares peer support through ESLint 9, while ESLint 9 is now end-of-life. Keep the compatible lint stack for this release; revisit ESLint 10 when the accessibility plugin supports it or select a maintained compatible replacement. Do not bypass the peer range silently. See [ESLint support status](https://eslint.org/version-support) and [eslint-plugin-jsx-a11y](https://www.npmjs.com/package/eslint-plugin-jsx-a11y).

Use pull requests and configure required status checks on `main` where available for the repository's GitHub plan. Add dependency-update automation and retain useful failure logs/browser traces.

## Planned Vercel delivery

- Configure the selected Next.js framework and application root.
- Create pull-request previews and production deployment from eligible `main` changes.
- Make the deployment job depend on passing checks. Choose one production deployment path so another automatic trigger cannot bypass that gate.
- Keep development, preview and production environment settings separate. Track only example environment files with placeholder values.
- Smoke-test a deployed round and document rollback to the previous working deployment.
- Add error reporting and provider usage monitoring as hosted server/API features arrive.

Acceptance: a fresh checkout passes on the selected Linux runner, deliberate check failures block the release job, a preview is playable, and production can be restored to a known working version.

## Public repository contents

Track source, docs, package manifests/lockfile and the public-only `.npmrc` files. The root `.gitignore` excludes dependencies, build/test output, local service metadata, environment files and machine artifacts. Keep actual credentials in the appropriate personal service's secret/environment settings when those integrations are introduced.
