import styles from '../styles/Home.module.css'

const links = [
  { href: '#about', label: 'about' },
  { href: '#work', label: 'work' },
  { href: '#projects', label: 'projects' },
  { href: '#skills', label: 'skills' },
  { href: '#contact', label: 'contact' },
]

export default function Nav({ theme, onToggleTheme }) {
  return (
    <nav className={styles.nav}>
      <a href="#top" className={styles.logo}>PRATEEK SAXENA</a>
      {links.map((l) => (
        <a key={l.href} href={l.href} className={`${styles.navLink} ${styles.navHide}`}>
          {l.label}
        </a>
      ))}
      <div className={styles.navSpacer} />
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label="Toggle theme"
        className={styles.themeToggle}
      >
        <span className={styles.themeDot} />
        {theme === 'dark' ? 'LIGHT' : 'DARK'}
      </button>
      <a
        href="https://drive.google.com/file/d/137UnmyOBw-iMib3hu03a6xkBgF6xWtLS/view?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.resumeBtn}
      >
        Résumé ↓
      </a>
    </nav>
  )
}
