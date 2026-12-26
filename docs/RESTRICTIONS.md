# Restrictions

These always hold, for people and for agents. They were agreed when the project was created, and `forge.yml` has them with their checks. An agent cannot change that file. A person changes a restriction in a pull request of its own, before the code that needs it.

## no-secrets-in-the-page

The page has no secret, because everybody who opens it can read all of it.

Forge checks it in every pull request.

## one-package-manager

Packages come from npm only.

Forge checks it in every pull request.
