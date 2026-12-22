# Contributing to maintainermate

Thanks for helping build MaintainerMate. This project is maintained by Naajih Siraj (Kaduna, Nigeria) and welcomes contributors of all experience levels — look for issues labelled `good first issue`.

## Getting started
1. Fork the repository and create a branch: `git checkout -b feat/short-description`.
2. Use Node 20+. There are no runtime dependencies to install for the core checks.
3. Run the tests before pushing: `node --check src/*.js` — all tests must pass.
4. Add or update tests for any behaviour you change.

## Pull requests
- Keep PRs focused: one change per PR, with a clear title.
- Explain *why* in the description; link the issue it closes (`Closes #123`).
- Never commit real secrets, API keys, or Stellar secret seeds — even testnet ones. Test fixtures must use obviously fake values.
- Heuristic checks must be documented as heuristics: flag for human review, never claim proof of safety or unsafety.

## Issues
Use the issue templates. For bugs, include steps to reproduce, expected vs actual behaviour, and your Node version. For features, describe the maintainer problem it solves.

## Code of conduct
By participating you agree to our [Code of Conduct](CODE_OF_CONDUCT.md).
