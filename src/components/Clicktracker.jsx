import { useState } from "react";

export default function ClickTracker() {
  const [totalClicks, setTotalClicks] = useState(0);
  const [history, setHistory] = useState([]);
  const [bump, setBump] = useState(false);

  function handleClick(label) {
    setTotalClicks((prev) => prev + 1);
    setHistory((prev) => [
      `${label} clicked: total: ${prev.length + 1}`,
      ...prev.slice(0, 200),
    ]);
    setBump(true);
    setTimeout(() => setBump(false), 200);
  }

  return (
    <div className="fb-card" id="fb-card-id" >
      <div className="fb-card-header">
        <div className="fb-card-avatar">CT</div>
        <div>
          <div className="fb-card-title">Click Tracker</div>
          <div className="fb-card-subtitle">Task 1 &amp; 2: onClick useState</div>
        </div>
      </div>

      <div className="fb-card-body">
        <div className="fb-counter-display">
          <div className={`fb-counter-number${bump ? " bump" : ""}`}>
            {totalClicks}
          </div>
          <div className="fb-counter-label">Total Clicks</div>
        </div>

        <div className="fb-section-label">React to this post</div>

        <div className="fb-action-row">
          <button
            className="fb-btn fb-btn-like"
            onClick={() => handleClick("Click")}
          >
            🤚 Click me
          </button>
          <button
            className="fb-btn fb-btn-like"
            onClick={() => handleClick("Like")}
          >
            👍 Like
          </button>

          <button
            className="fb-btn fb-btn-share"
            onClick={() => handleClick("Share")}
          >
            🔗 Share
          </button>

          <button
            className="fb-btn fb-btn-subscribe"
            onClick={() => handleClick("Subscribe")}
          >
            🔔 Subscribe
          </button>
        </div>

        {history.length > 0 && (
          <>
            <div className="fb-divider" />
            <div className="fb-section-label">Recent activity</div>
            <ul className="fb-history">
              {history.map((entry, index) => (
                <li key={index}>{entry}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}