"use client";

import { useEffect, useState } from "react";
import styles from "../article.module.css";

export default function ViewCounter({ slug }: { slug: string }) {
  const [views, setViews] = useState<number>(0);

  useEffect(() => {
    if (!slug) return;

    const VIEW_KEY = "articleViews";
    const SESSION_KEY = `viewed-${slug}`;

    if (sessionStorage.getItem(SESSION_KEY)) {
      const stored = localStorage.getItem(VIEW_KEY);
      const data = stored ? JSON.parse(stored) : {};
      setViews(data[slug] || 0);
      return;
    }

    const stored = localStorage.getItem(VIEW_KEY);
    const data = stored ? JSON.parse(stored) : {};

    data[slug] = (data[slug] || 0) + 1;

    localStorage.setItem(VIEW_KEY, JSON.stringify(data));
    sessionStorage.setItem(SESSION_KEY, "true");

    setViews(data[slug]);
  }, [slug]);

  return (
    <span className={styles.metaItem}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path
          d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"
          stroke="#a7faff"
          strokeWidth="1.5"
        />
        <circle cx="12" cy="12" r="3" stroke="#a7faff" strokeWidth="1.5" />
      </svg>
      {views} views
    </span>
  );
}
