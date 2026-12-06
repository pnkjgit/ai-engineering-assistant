# AI Engineering Assistant

An early civil-engineering workspace prototype. The current scope includes an enterprise-style page shell, an orbitable sample model, and a component palette. Users can place components, select a placed component and click a new floor point to move it, apply a finish color to the floor, and undo, redo, or reset workspace edits. Placements and finishes are held in browser memory only; saving, full model editing, project data, and document analysis are not implemented yet.

## Stack

- React and TypeScript
- Three.js with React Three Fiber and Drei
- Vite

## Source structure

```text
src/
  app/                 Application entry and composition
  features/
    component-placement/ Component catalog and placement palette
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
