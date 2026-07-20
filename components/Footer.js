import styles from '../styles/Home.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.wrap} ${styles.footerInner}`}>
        <span className={styles.footerName}>PRATEEK SAXENA</span>
        <span className={styles.footerMeta}>© 2026 · Built with intent, not templates.</span>
      </div>
    </footer>
  )
}
