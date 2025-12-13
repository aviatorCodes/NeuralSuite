"use client";

import styles from "./write-for-us.module.css";

function SendIcon({ width = 58, height = 58 }: { width?: number; height?: number }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M22 2L11 13"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 2L15 22L11 13L2 9L22 2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export default function WriteForUs() {
  const handleEmailClick = () => {
    window.location.href =
      "mailto:neuralhive.ecc@pes.edu?subject=Proposal%20Submission&body=Hi%20Neural%20Hive%2C%0A%0AI'd%20love%20to%20submit%20a%20proposal%20for...";
  };

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <SendIcon width={58} height={58} />
        <h1 className={styles.title}>Write for Neural Hive</h1>
        <p className={styles.subtitle}>
          Want to create blogs, visualizations, or essays about AI, ML, design, or engineering?
          We’d love to feature your work.
        </p>
      </div>

      {/* Form card */}
      <div className={styles.formCard}>
        <h3 className={styles.cardTitle}>📩 How to Contribute</h3>

        <p className={styles.description}>Send us your idea, outline, or draft at:</p>

        <a href="mailto:neuralhive.ecc@pes.edu" className={styles.emailLink}>
          neuralhive.ecc@pes.edu
        </a>

        <p className={styles.responseTime}>We usually respond within 1 - 2 days.</p>

        <button className={styles.submitButton} type="button" onClick={handleEmailClick}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M22 2L11 13"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M22 2L15 22L11 13L2 9L22 2Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
            Submit Proposal
          </span>
        </button>
      </div>
    </div>
  );
}
