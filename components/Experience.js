import styles from '../styles/Home.module.css'

const jobs = [
  {
    company: 'Oracle',
    role: 'Member of Technical Staff',
    period: 'JUL 2024 — 2026',
    location: 'Bangalore',
    projects: [
      {
        name: 'Select AI',
        bullets: [
          'Designed and shipped an open-source Python SDK for Oracle Select AI enabling RAG, NL2SQL, agentic workflows, and vector search against Autonomous Database.',
          'Enhanced NL2SQL functionality and ran cross-provider LLM benchmarking and accuracy tests to tune prompts.',
          'Implemented Vector Search and enabled RAG using offline ONNX embeddings and in-database similarity search.',
        ],
      },
      {
        name: 'DBMS_CLOUD',
        bullets: [
          'Developed an SQL migration package to transform PostgreSQL, MySQL, and MSSQL into Oracle SQL.',
          'Integrated cloud function invocation (AWS Lambda, Azure & GCP functions) into Autonomous Database workflows.',
        ],
      },
    ],
  },
  {
    company: 'Citrix',
    role: 'Associate Software Engineer',
    period: 'JUL 2022 — JUL 2024',
    location: 'Bangalore',
    projects: [
      {
        name: 'HA Daemon',
        bullets: [
          'Built a Python-based High Availability Daemon for NetScaler on AWS with seamless failover.',
          'Replaced legacy ENI transfer with EIP and PIP migration, reducing failover downtime by ~50%.',
        ],
      },
      {
        name: 'Zero Touch Provisioning',
        bullets: [
          'Created Preboot Userdata feature for NetScaler on Linux, automating license setup, startup scripts, and interface configuration.',
          'Reduced setup time by ~90% and eliminated operational costs for customers and internal testing.',
        ],
      },
      {
        name: 'Cloud Sanity Checker',
        bullets: [
          'Independently built a tool to detect and prevent cloud deployment misconfigurations.',
          'Presented to ~500 stakeholders; adopted as official deployment utility, reducing config errors by ~40%.',
        ],
      },
    ],
  },
  {
    company: 'Internships',
    role: 'Citrix · Trademanza',
    period: '2020 — 2021',
    location: '',
    projects: [
      {
        name: 'Citrix — Summer Intern · 2021',
        bullets: [
          'Implemented API endpoint testing in Python and Perl, increasing test coverage for SD-WAN Orchestrator by 25%.',
          'Designed automation framework using Ansible playbooks.',
        ],
      },
      {
        name: 'Trademanza — Software Intern · 2020',
        bullets: [
          'Built interactive UI with ReactJS and Redux for an undergrad startup at NIT Warangal.',
          'Implemented mock stock games, news feed integration, learning modules, and quizzes.',
        ],
      },
    ],
  },
]

export default function Experience() {
  return (
    <section id="work" data-reveal className={styles.section}>
      <div className={styles.wrap}>
        <div className={styles.experienceInner}>
          <div className={styles.experienceHead}>
            <p className={styles.kicker} style={{ margin: 0 }}>~/experience</p>
            <h2 className={styles.sectionTitle}>Where I&apos;ve worked</h2>
          </div>

          {jobs.map((job) => (
            <div key={job.company} className={styles.workRow}>
              <div className={styles.workLeft}>
                <p className={styles.workCompany}>{job.company}</p>
                <p className={styles.workRole}>{job.role}</p>
                <p className={styles.workPeriod}>{job.period}</p>
                {job.location && <p className={styles.workLocation}>{job.location}</p>}
              </div>
              <div className={styles.workRight}>
                {job.projects.map((p) => (
                  <div key={p.name}>
                    <p className={styles.workProjectTitle}>{p.name}</p>
                    <ul className={styles.workBullets}>
                      {p.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
