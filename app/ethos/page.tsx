"use client";

import Image from "next/image";
import styles from "./ethos.module.css";

export default function Ethos() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1 className={styles.title}>Our Ethos</h1>
        <p className={styles.subtitle}>
          We are a student-driven community passionate about AI and ML, committed to
          hands-on learning, collaboration, and ethical innovation. Our club thrives
          on curiosity, and sharing knowledge, empowering students to
          transform ideas into real-world solutions while fostering
          responsible, and vibrant AI ecosystem.
        </p>
      </div>

      <div className={styles.card}>
        <h3 className={styles.cardTitle}>What Drives Us</h3>

        <p className={styles.cardText}>
          Our ethos is rooted in integrity, innovation, and community. 
          We strive to create products and experiences that empower individuals,
          foster collaboration, and positively impact the world.
        </p>
      </div>

      <div className={styles.hiveImageWrapper}>
        <Image
          src="/hive.png"
          alt="Neural Hive Mark"
          width={190}
          height={190}
          className={styles.hiveImage}
          priority
        />
      </div>
    </div>
  );
}
