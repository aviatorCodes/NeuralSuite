import Link from "next/link";
import Image from "next/image";
import styles from "./FeaturedArticles.module.css";
import { articles } from "@/app/posts/articleData";

export default function FeaturedArticles() {
  const featured = articles.slice(3, 6);

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.heading}>Featured Blogs</h2>

      <div className={styles.grid}>
        {featured.map((article) => (
          <Link
            key={article.slug}
            href={`/posts/${article.slug}`}
            className={styles.card}
          >
            <div className={styles.imageWrapper}>
              <Image
                src={article.coverImage}
                alt={article.title}
                fill
                className={styles.image}
                priority
              />
            </div>

            <div className={styles.content}>
              <h3>{article.title}</h3>
              <p>{article.subheading}</p>

              <div className={styles.meta}>
                <img src={article.authorImage} alt={article.author} className={styles.authorImg} />
                {article.author} · {article.date} · {article.read}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
