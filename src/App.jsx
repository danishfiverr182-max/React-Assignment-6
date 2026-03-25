import { useState } from "react";
import ClickTracker from "./components/ClickTracker";
import ColorChanger from "./components/ColorChanger";
import "./index.css";

export default function App() {
  const [bgColor, setBgColor] = useState(null);

  function handleColorChange(hex) {
    setBgColor(hex);
  }

  return (
    <div
      className="fb-page"
      style={{ background: bgColor ?? "#f0f2f5" }}
    >
      <h1 className="fb-page-title">
        React Assignment #6: Event Handling
      </h1>

      <div className="fb-row">
        <div className="fb-col">
          <ClickTracker />
        </div>

        <div className="fb-col">
          <ColorChanger onColorChange={handleColorChange} />
        </div>
      </div>
    </div>
  );
}