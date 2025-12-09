import React from "react";
import { ViewTransition } from "react";

export default function WrongPlacement() {
  return (
    <div>
      {/* ✗ ViewTransition is NOT the first DOM node */}
      <h2>Title first</h2>
      <ViewTransition>
        <p>This will NOT activate a ViewTransition animation.</p>
      </ViewTransition>
    </div>
  );
}
