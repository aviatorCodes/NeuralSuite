"use client";

import { useEffect, useState } from "react";

export function useArticleViews(slug: string) {
  const [views, setViews] = useState<number>(0);

  useEffect(() => {
    if (!slug) return;

    const key = "articleViews";
    const stored = localStorage.getItem(key);
    const data = stored ? JSON.parse(stored) : {};

    if (!data[slug]) {
      data[slug] = 1;
    } else {
      data[slug] += 1;
    }

    localStorage.setItem(key, JSON.stringify(data));
    setViews(data[slug]);
  }, [slug]);

  return views;
}
