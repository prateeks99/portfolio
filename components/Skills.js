import styles from '../styles/Home.module.css'

const skills = [
  {
    category: 'Languages',
    items: ['Python', 'Perl', 'C++', 'SQL', 'Shell', 'Java', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    category: 'Cloud & Infrastructure',
    items: ['AWS', 'GCP', 'Azure', 'OCI', 'Docker', 'Unix', 'Linux Kernel'],
  },
  {
    category: 'Frameworks & Tools',
    items: ['React', 'Next.js', 'Express', 'Flask', 'Spring Boot', 'Tailwind CSS', 'Git', 'Ansible'],
  },
  {
    category: 'Databases & Data',
    items: ['Oracle DB', 'MongoDB', 'Redis', 'Firebase', 'Vector Search', 'ONNX'],
  },
  {
    category: 'Domains',
    items: ['AI/ML', 'RAG', 'NL2SQL', 'Cloud Computing', 'Networking', 'IoT', 'DevOps'],
  },
]

export default function Skills() {
  const [left, right] = [skills.slice(0, 3), skills.slice(3)]

  return (
    <section id="skills" data-reveal className={styles.sectionSurface}>
      <div className={styles.wrap}>
        <p className={styles.kicker} style={{ paddingTop: 56 }}>~/skills</p>
        <div className={styles.skillsGrid} style={{ paddingTop: 0 }}>
          <div>
            {left.map((s) => (
              <div key={s.category} className={styles.skillCategory}>
                <h3 className={styles.skillCategoryTitle}>{s.category}</h3>
                <div className={styles.skillTags}>
                  {s.items.map((item) => (
                    <span key={item} className={styles.skillTag}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div>
            {right.map((s) => (
              <div key={s.category} className={styles.skillCategory}>
                <h3 className={styles.skillCategoryTitle}>{s.category}</h3>
                <div className={styles.skillTags}>
                  {s.items.map((item) => (
                    <span key={item} className={styles.skillTag}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
