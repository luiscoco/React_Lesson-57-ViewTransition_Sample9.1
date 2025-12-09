# React 19.2.1 - ViewTransition WrongPlacement example

Small Vite + React 19.2.1 application that shows the `WrongPlacement` example
from the slides. The `<ViewTransition>` component is **not** the first DOM node
in the tree, so it will not activate a ViewTransition animation.

## Features

- Demonstrates a View Transition that fails to activate when it is not the first DOM node.
- Mirrors the troubleshooting slide "Wrong placement (no activation)" for quick reference.
- Minimal scaffold: Vite + React 19 with a single feature component.

### Core component

```jsx
// src/WrongPlacement.jsx
import React from "react";
import { ViewTransition } from "react";

export default function WrongPlacement() {
  return (
    <div>
      {/* ViewTransition is NOT the first DOM node */}
      <h2>Title first</h2>
      <ViewTransition>
        <p>This will NOT activate a ViewTransition animation.</p>
      </ViewTransition>
    </div>
  );
}
```

The `<h2>` renders before `<ViewTransition>`, so no transition is triggered.

### Page layout

```jsx
// src/App.jsx
<main>
  <h1>9. Troubleshooting - placement and name collisions</h1>
  <h2>9.1 Wrong placement (no activation)</h2>
  <p>...explanation...</p>
  <section>
    <WrongPlacement />
  </section>
</main>
```

## How to run

1) Install dependencies:

```bash
npm install
```

2) Start the dev server:

```bash
npm run dev
```

3) Open the shown localhost URL and observe that the view transition does not activate because of the wrapper placement.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```
