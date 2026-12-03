// Import React for JSX support and rendering utilities.
import React from "react";
// Import ReactDOM to attach the application to the HTML document.
import ReactDOM from "react-dom/client";
// Import the top-level application component.
import App from "./App";
// Import the global stylesheet used by the whole application.
import "./style.css";

// Create a React root inside the element with id="root".
ReactDOM.createRoot(document.getElementById("root")).render(
  // Enable development checks that detect unsafe or unexpected React behavior.
  <React.StrictMode>
    {/* Render the main application component. */}
    <App />
  </React.StrictMode>
);