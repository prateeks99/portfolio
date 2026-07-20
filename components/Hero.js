import styles from '../styles/Home.module.css'

export default function Hero() {
  return (
    <header id="top" className={styles.hero}>
      <div className={styles.wrap}>
        <div className={styles.heroSplit}>
          <div>
            <p className={styles.heroWhoami}>
              <span>$</span> whoami <span>— Software Engineer, incoming MS @ NYU Tandon</span>
            </p>
            <h1 className={styles.heroTitle}>
              AI-native<br />database<br /><span>systems.</span>
            </h1>
            <p className={styles.heroLede}>
              Open-source SDKs, in-database RAG &amp; vector search, high-availability
              networking. Building the intelligent layer between data and models.
            </p>
          </div>

          <div className={styles.terminal}>
            <div className={styles.terminalHeader}>
              <span className={styles.terminalDots}>
                <span className={styles.terminalDotAccent} />
                <span className={styles.terminalDotMuted} />
                <span className={styles.terminalDotMuted} />
              </span>
              <span className={styles.terminalLabel}>prateek@brooklyn: ~/agent</span>
            </div>
            <pre className={styles.terminalBody}>
              <div><span className={styles.terminalPrompt}>▸</span> ./agent --start</div>
              <div><span className={styles.terminalMuted}>loading weights .. </span><span className={styles.terminalOk}>ok</span></div>
              <div><span className={styles.terminalMuted}>indexing vectors . </span><span className={styles.terminalOk}>ok</span></div>
              <div><span className={styles.terminalMuted}>autonomous_db .... </span><span className={styles.terminalOk}>ok</span></div>
              <span className={styles.terminalArt}>{'\n     ╔═══════════╗\n     ║  ◉  ┬  ◉  ║\n     ║   ╰───╯   ║\n     ╚══╤═════╤══╝\n   ┌────┴─────┴────┐\n   │  C O D E      │\n   │  A G E N T    │\n   └───────────────┘'}</span>
              <div><span className={styles.terminalPrompt}>▸</span> agent ready<span className={styles.cursor} /></div>
            </pre>
          </div>
        </div>
      </div>

      <div className={styles.statsRow}>
        <div className={styles.statCol}>
          <p className={styles.statLede}>
            I build AI-powered database systems and networking infrastructure — from
            open-source SDKs to in-database RAG and vector search.
          </p>
        </div>
        <div className={styles.statCol}>
          <p className={styles.statLabel}>Now</p>
          <p className={styles.statValue}>NYU Tandon</p>
          <p className={styles.statSub}>MS CS · Brooklyn, NYC</p>
        </div>
        <div className={styles.statCol}>
          <p className={styles.statLabel}>Previously</p>
          <p className={styles.statValue}>Oracle</p>
          <p className={styles.statSub}>MTS · Bangalore, ’22–’26</p>
        </div>
      </div>
    </header>
  )
}
