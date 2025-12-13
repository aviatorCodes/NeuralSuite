"use client";

import ParticleOrb from "@/components/particle-orb";
import styles from "./about.module.css";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className={styles.aboutContainer}>
      
      <ParticleOrb />

      <div className={styles.scrollWrapper}>

        <section className={styles.scrollSection}>
          <h1 className={styles.sectionTitle}>What We Do</h1>
          <p className={styles.sectionText}>
            We conduct workshops, projects, lectures, and collaborative activities
            designed to foster hands-on experience and real-world learning.
          </p>
        </section>

        <section className={styles.scrollSection}>
          <h1 className={styles.sectionTitle}>Our Mission</h1>
          <p className={styles.sectionText}>
            Our mission is to empower students with the knowledge and skills to explore
            the rapidly evolving fields of Artificial Intelligence and Machine Learning.
          </p>
        </section>

        <section className={`${styles.scrollSection} ${styles.lastSection}`}>
          <h1 className={styles.sectionTitle}>ML Mondays</h1>
          <p className={styles.sectionText}>
            ML Mondays is a weekly event or initiative aimed at bringing together individuals passionate about machine learning, AI, and data science. Whether you're a beginner looking to dive into the world of ML or an experienced practitioner staying on top of the latest trends, ML Mondays provides a platform to learn, collaborate, and share knowledge.
            <br /><br />
            The format often includes a mix of educational content, hands-on workshops, live demos, guest speakers, and discussions about emerging tools and techniques in machine learning. It’s a space for community engagement, networking with like-minded individuals, and staying updated on the fast-evolving field of AI.
          </p>

          <div className={styles.footerWrapper}>
            <Footer />
          </div>
        </section>

      </div>
    </div>
  );
}
