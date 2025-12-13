"use client";

export default function ScrollToFeaturedButton() {
  return (
    <button
      className="cta-button"
      onClick={() => {
        const section = document.getElementById("featured-articles");
        section?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      Featured Blogs
    </button>
  );
}
