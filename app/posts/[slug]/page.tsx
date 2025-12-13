import styles from "../article.module.css";
import Link from "next/link";
import { articles } from "../articleData";
import ViewCounter from "./ViewCounter";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return <div className={styles.notFound}>Article not found.</div>;
  }

  return (
    <div className={styles.articleWrapper}>
      <Link href="/posts" className={styles.backButton}>
        ← Back
      </Link>

      <img
        src={article.coverImage}
        alt={article.title}
        className={styles.cover}
      />

      <div className={styles.metaRow}>
        <span className={styles.metaItem}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 
              1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 
              1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
              stroke="#a7faff"
              strokeWidth="1.5"
            />
          </svg>
          {article.author}
        </span>

        <span className={styles.metaItem}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M8 2v2m8-2v2M3 8h18M5 12h14M5 16h8"
              stroke="#a7faff"
              strokeWidth="1.5"
            />
          </svg>
          {article.date}
        </span>

        <span className={styles.metaItem}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle
              cx="12"
              cy="12"
              r="9"
              stroke="#a7faff"
              strokeWidth="1.5"
            />
            <path
              d="M12 6v6l4 2"
              stroke="#a7faff"
              strokeWidth="1.5"
            />
          </svg>
          {article.read}
        </span>

        <ViewCounter slug={article.slug} />
      </div>

      <h1 className={styles.title}>{article.title}</h1>

      {article.subheading && (
        <h2 className={styles.subtitle}>{article.subheading}</h2>
      )}

      <div className={styles.content}>
        {article.content
          .trim()
          .split("\n")
          .map((line, idx) => {
            const lazyLine = line.replace(
              /<img /g,
              '<img loading="lazy" decoding="async" '
            );

            return (
              <div
                key={idx}
                dangerouslySetInnerHTML={{ __html: lazyLine }}
              />
            );
          })}
      </div>
    </div>
  );
}
