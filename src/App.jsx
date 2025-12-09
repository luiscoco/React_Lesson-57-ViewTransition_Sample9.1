import React from "react";
import WrongPlacement from "./WrongPlacement.jsx";

export default function App() {
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: "1.5rem" }}>
      <h1>9. Troubleshooting - placement and name collisions</h1>
      <h2>9.1 Wrong placement (no activation)</h2>
      <p>
        This example reproduces the <code>WrongPlacement</code> component where
        the <code>&lt;ViewTransition&gt;</code> wrapper is not the first DOM
        node. As a result, the transition will not be activated.
      </p>
      <section
        style={{
          marginTop: "2rem",
          padding: "1rem",
          borderRadius: "0.75rem",
          border: "1px solid #ddd",
        }}
      >
        <WrongPlacement />
      </section>
    </main>
  );
}
