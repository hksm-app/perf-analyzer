# Contributing

Thanks for considering a contribution!

## Getting started

1) Fork the repo and create a feature branch.
2) Install `web-ext`:

```
npm i -g web-ext
```

3) Load the extension in Firefox:

- `about:debugging#/runtime/this-firefox`
- **Load Temporary Add-on**
- Choose `manifest.json`

## Development workflow

- Make changes.
- Run:

```
web-ext lint
```

## Pull request guidelines

- Keep changes focused and easy to review.
- Update `README.md` when behavior changes.
- Bump `version` in `manifest.json` for user-facing changes.

## Reporting issues

Please include:

- Firefox version
- OS
- Steps to reproduce
- Expected vs actual behavior

