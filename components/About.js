import styles from '../styles/Home.module.css'

export default function About() {
  return (
    <section id="about" data-reveal className={styles.section}>
      <div className={`${styles.wrap} ${styles.aboutGrid}`}>
        <div className={styles.aboutMain}>
          <p className={styles.kicker}>~/about</p>
          <h2 className={styles.aboutTitle}>Four years shipping production systems.</h2>
          <p className={styles.aboutText}>
            I&apos;m a software engineer working at the intersection of data infrastructure and
            machine learning. At Oracle I shipped the open-source SDK and in-database AI
            features that let developers build RAG, NL2SQL and vector-search applications on
            Autonomous Database.
          </p>
          <p className={styles.aboutTextMuted}>
            Four years across Oracle and Citrix taught me high-availability networking,
            cross-cloud orchestration and the discipline of tooling that hundreds of engineers
            actually depend on. Now heading to Brooklyn for an MS at NYU Tandon, aiming toward
            ML / research engineering.
          </p>
        </div>
        <div className={styles.aboutSide}>
          <div className={styles.detailItem}>
            <p className={styles.detailLabel}>Location</p>
            <p className={styles.detailValue}>Brooklyn, NYC</p>
          </div>
          <div className={styles.detailItem}>
            <p className={styles.detailLabel}>Education</p>
            <p className={styles.detailValue}>MS CS, NYU Tandon (2026–2028)</p>
            <p className={styles.detailValue}>B.Tech ECE, NIT Warangal (2018–2022)</p>
          </div>
          <div className={styles.detailItem}>
            <p className={styles.detailLabel}>Email</p>
            <p className={styles.detailValue}>prateeksaxena1999@gmail.com</p>
          </div>
        </div>
      </div>
    </section>
  )
}
