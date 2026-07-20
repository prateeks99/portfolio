import styles from '../styles/Home.module.css'

export default function Contact() {
  return (
    <section id="contact" data-reveal className={styles.contact}>
      <div className={styles.wrap}>
        <div className={styles.contactInner}>
          <p className={styles.contactWhoami}><span style={{ opacity: 0.7 }}>$</span> ./contact --now</p>
          <h2 className={styles.contactTitle}>Let&apos;s build<br />something intelligent.</h2>
          <div className={styles.contactGrid}>
            <div className={styles.contactInfo}>
              <a href="mailto:prateeksaxena1999@gmail.com" className={styles.contactEmail}>
                prateeksaxena1999@gmail.com
              </a>
              <p className={styles.contactSub}>Brooklyn, NYC · open to relocation</p>
            </div>
            <div className={styles.contactLinks}>
              <a
                href="https://github.com/prateeks99"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactLinkBtn}
              >
                <span>GitHub</span><span>↗</span>
              </a>
              <a
                href="https://www.linkedin.com/in/prateeks99/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactLinkBtn}
              >
                <span>LinkedIn</span><span>↗</span>
              </a>
              <a
                href="https://drive.google.com/file/d/137UnmyOBw-iMib3hu03a6xkBgF6xWtLS/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactLinkBtnFilled}
              >
                <span>Download résumé</span><span>↓</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
