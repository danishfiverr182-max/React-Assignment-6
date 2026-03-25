import { useState } from "react";

const COLOR_OPTIONS = [
  { label: "Red", hex: "#e74c3c" },
  { label: "Blue", hex: "#1877f2" },
  { label: "Green", hex: "#1a7f37" },
];

function generateRandomColor() {
  const hue = Math.floor(Math.random() * 360);
  return {
    label: `Random (hue ${hue}°)`,
    hex: `hsl(${hue}, 60%, 45%)`,
  };
}

export default function ColorChanger({ onColorChange }) {
  const [currentLabel, setCurrentLabel] = useState("None");

  function changeColor(hex, label) {
    setCurrentLabel(label);
    onColorChange(hex, label);
  }

  function handleReset() {
    setCurrentLabel("None");
    onColorChange(null, "None");
  }

  function handleRandomColor() {
    const { hex, label } = generateRandomColor();
    changeColor(hex, label);
  }

  return (
    <div className="fb-card">
      <div className="fb-card-header">
        <div className="fb-card-avatar">🎨</div>
        <div>
          <div className="fb-card-title">Color Changer</div>
          <div className="fb-card-subtitle">
            Task 3, 4, 5 &amp; Challenge: Page Background
          </div>
        </div>
      </div>

      <div className="fb-card-body">
        <div className="fb-status-pill">
          <span className="fb-status-dot" />
          Current Color: <strong>&nbsp;{currentLabel}</strong>
        </div>

        <div className="fb-section-label">Change page background</div>

        <div className="fb-action-row">
          {COLOR_OPTIONS.map(({ label, hex }) => (
            <button
              key={label}
              className="fb-btn fb-btn-color"
              style={{ "--clr": hex }}
              onClick={() => changeColor(hex, label)}
            >
              {label}
            </button>
          ))}

          <button className="fb-btn fb-btn-reset" onClick={handleReset}>
            ↩ Reset
          </button>
        </div>

        <div className="fb-divider" />

        <div className="fb-section-label">Challenge: Random Generator</div>
        <div className="fb-action-row">
          <button className="fb-btn fb-btn-random" onClick={handleRandomColor}>
            🎲 Random Color
          </button>
        </div>
      </div>
    </div>
  );
}
