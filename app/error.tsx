"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="route-loading">
      <h2>Something went wrong</h2>
      <p>The page could not load. Check your connection and try again.</p>
      <button className="nav-button" onClick={reset}>Try again</button>
    </div>
  );
}
