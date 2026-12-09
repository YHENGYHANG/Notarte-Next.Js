"use client";

import { useEffect, useState } from "react";

// Client Component: needs state, click handling and localStorage.
export default function FavoriteButton({ projectId }: { projectId: string }) {
  const storageKey = `favorite:${projectId}`;
  const [isFavorite, setIsFavorite] = useState(false);

  // Restore the saved choice after the page loads in the browser.
  useEffect(() => {
    try {
      setIsFavorite(localStorage.getItem(storageKey) === "1");
    } catch {
      /* storage unavailable: keep default */
    }
  }, [storageKey]);

  function toggle() {
    const next = !isFavorite;
    setIsFavorite(next);
    try {
      if (next) localStorage.setItem(storageKey, "1");
      else localStorage.removeItem(storageKey);
    } catch {
      /* ignore */
    }
  }

  return (
    <button
      type="button"
      className={`favorite ${isFavorite ? "is-on" : ""}`}
      onClick={toggle}
      aria-pressed={isFavorite}
    >
      {isFavorite ? "Favorited ❤️" : "Favorite"}
    </button>
  );
}
