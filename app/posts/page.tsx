import Link from "next/link";
import styles from "./posts.module.css";
import { articles } from "./articleData";
import ParticleOrb from "@/components/particle-orb";

export default function PostsPage() {
  return (
    <div className={styles.pageWrapper}>
      <ParticleOrb />
      <h1 className={styles.header}>All Articles</h1>
      <div className={styles.cardRow}>
        {articles.map((a) => (
          <Link href={`/posts/${a.slug}`} key={a.slug} className={styles.card}>
            <img src={a.coverImage} alt={a.title} className={styles.cardImage} />

            <div className={styles.cardContent}>
              <h2>{a.title}</h2>

              <div className={styles.metaRow}>
                <img src={a.authorImage} alt={a.author} className={styles.authorImg} />
                <span>{a.author}</span>
                <span>• {a.date}</span>
                <span>• {a.read}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
