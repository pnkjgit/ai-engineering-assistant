# AI Engineering Assistant

An early civil-engineering workspace prototype. The current scope is intentionally limited to an enterprise-style page shell and an orbitable 3D sample model. Editing, project data, and document analysis are not implemented yet; new capabilities will be introduced incrementally.

## Stack

- React and TypeScript
- Three.js with React Three Fiber and Drei
- Vite

## Source structure

```text
src/
  app/                 Application entry and composition
  features/
    model-viewer/      3D viewer feature
    workspace/         Shared workspace layout and project header
  pages/               Page-level composition
  styles/              Global styles
```

## Development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run lint
npm run build
```
