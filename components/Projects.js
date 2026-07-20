import { useMemo, useState } from 'react'
import styles from '../styles/Home.module.css'

const projects = [
  {
    title: 'Select AI Python SDK',
    org: 'Oracle',
    desc: 'Production open-source SDK that puts RAG, NL2SQL, agentic workflows, and vector search on Oracle Autonomous Database — shipped publicly, real developer users.',
    tags: ['Python', 'AI/ML', 'RAG', 'NL2SQL', 'Vector Search'],
    cats: ['Python', 'AI/ML', 'Cloud'],
    link: 'https://github.com/oracle/python-select-ai',
  },
  {
    title: 'HA Daemon',
    org: 'Citrix',
    desc: 'Keeps NetScaler on AWS running when instances fail — seamless failover via EIP/PIP migration, cutting downtime by ~50% over the legacy ENI approach.',
    tags: ['Python', 'AWS', 'Networking', 'HA'],
    cats: ['Python', 'Cloud', 'Networking'],
  },
  {
    title: 'Zero Touch Provisioning',
    org: 'Citrix',
    desc: 'Eliminated manual NetScaler setup entirely — automated license activation, interface config, and startup scripts; ~90% reduction in provisioning time.',
    tags: ['Python', 'Linux', 'Automation'],
    cats: ['Python', 'Networking'],
  },
  {
    title: 'Cloud Sanity Checker',
    org: 'Citrix',
    desc: 'Catches cloud deployment misconfigurations before they reach production — adopted org-wide by ~500 engineers, reducing config errors by ~40%.',
    tags: ['Python', 'AWS', 'Cloud', 'DevOps'],
    cats: ['Python', 'Cloud'],
  },
  {
    title: 'DunderChat',
    org: 'Personal',
    desc: 'Real-time group chat — instant messaging with multi-user rooms, Socket.IO event streaming, and persistent message history.',
    tags: ['Next.js', 'Express', 'Socket.IO', 'MongoDB'],
    cats: ['Web'],
    link: 'https://github.com/prateeks99/dunderchat',
  },
  {
    title: 'tasks (TUI)',
    org: 'Personal',
    desc: 'Local to-do CLI built for developers who live in the terminal — keyboard-driven, zero context-switch to a browser.',
    tags: ['Python', 'CLI', 'TUI'],
    cats: ['Python'],
    link: 'https://github.com/prateeks99/tasks',
  },
  {
    title: 'exptrack',
    org: 'Personal',
    desc: 'Log and categorize personal spending with a full-stack app — React frontend, Spring Boot backend, built to understand where money actually goes.',
    tags: ['React', 'Spring Boot', 'Java', 'Full Stack'],
    cats: ['Web'],
    link: 'https://github.com/prateeks99/expense_tracker',
  },
]

const olderProjects = [
  {
    title: 'Kylo:Run',
    desc: 'Open-source 2D game.',
    link: 'https://github.com/prateeks99/GameDev_Project1',
  },
  {
    title: 'Post-it!',
    desc: 'Community notes app.',
    link: 'https://github.com/prateeks99/notesapp',
  },
  {
    title: 'Real-time Chat Application',
    desc: 'MERN + Socket.IO chat app with OAuth2, Docker, GCP — NIT Warangal project.',
  },
  {
    title: 'LoRa Patient Monitoring System',
    desc: 'IoT health monitoring with Arduino, LoRa, Firebase — NIT Warangal project.',
  },
]

const filters = ['All', 'Python', 'AI/ML', 'Cloud', 'Networking', 'Web']

export default function Projects() {
  const [active, setActive] = useState('All')

  const visible = useMemo(
    () => (active === 'All' ? projects : projects.filter((p) => p.cats.includes(active))),
    [active]
  )

  return (
    <section id="projects" data-reveal className={styles.section}>
      <div className={styles.wrap}>
        <div className={styles.projectsInner}>
          <div className={styles.projectsHead}>
            <h2 className={styles.sectionTitle}>
              <span style={{ color: 'var(--accent)' }}>~/</span>projects
            </h2>
            <p className={styles.projectsGrep}><span style={{ color: 'var(--accent)' }}>$</span> grep --tech</p>
          </div>

          <div className={styles.filterBar}>
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                className={f === active ? styles.filterBtnActive : styles.filterBtn}
              >
                {f}
              </button>
            ))}
          </div>

          <div className={styles.projectGrid}>
            {visible.map((p) => (
              <article key={p.title} className={styles.projectCard}>
                <div className={styles.projectCardHead}>
                  <span className={styles.projectOrg}>{p.org}</span>
                </div>
                <h3 className={styles.projectTitle}>
                  {p.link
                    ? <a href={p.link} target="_blank" rel="noopener noreferrer">{p.title} &rarr;</a>
                    : p.title}
                </h3>
                <p className={styles.projectDesc}>{p.desc}</p>
                <div className={styles.projectTags}>
                  {p.tags.map((t) => (
                    <span key={t} className={styles.tag}>{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className={styles.olderProjects}>
            <p className={styles.olderTitle}>Also on GitHub</p>
            {olderProjects.map((p) => (
              <div key={p.title} className={styles.olderLink}>
                {p.link
                  ? <a href={p.link} target="_blank" rel="noopener noreferrer">{p.title} &rarr;</a>
                  : <span style={{ fontFamily: 'var(--font-mono)' }}>{p.title}</span>}
                <span>{p.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
