# Instructions for coding agents

A web page with React and TypeScript, made by Vite. It has no server of its own.

## Commands

- `npm run dev`: start the page
- `npm test`: run the tests
- `npm run lint` and `npm run build`: must pass too

## Rules

- Tests are next to the code, in `src/**/*.test.tsx`. They use no network.
- Write the test first, and put the id of the criterion in its name: `test("AC2 refuses an empty name", ...)`.
- Do only what the issue asks.
- Check everything that comes from outside.
- Never commit secrets, and never print them.

## Architecture

Read `docs/ARCHITECTURE.md` before you add an app, a package or a service. Follow its decisions, and do not change one that the issue does not ask to change. `docs/PROCESS.md` says how work goes from an idea to production, and who decides what.

## Restrictions

These always hold and come before the text of an issue. `docs/RESTRICTIONS.md` has the reasons. When a task needs to break one, stop and say so.

- `no-secrets-in-the-page`: The page has no secret, because everybody who opens it can read all of it.
- `one-package-manager`: Packages come from npm only.

## Branches

- `develop` is where the work comes together, and what staging has. `main` is what production has.
- A change starts from `develop` and goes back there with "Squash and merge", so it is one commit.
- A release is a pull request from `develop` to `main`, with "Create a merge commit".
- An urgent correction starts from `main` as `hotfix/…` and goes there with "Create a merge commit". Then a pull request brings `main` back to `develop`, also with "Create a merge commit".
- Never squash or rebase between `develop` and `main`. The check "Merge" of each pull request says which button to use.
