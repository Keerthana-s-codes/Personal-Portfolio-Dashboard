import withFadeIn from '../../hoc/withFadeIn'
import Button from '../../components/Button/Button'
import styles from './Profile.module.scss'

const skills = [
  'Java', 'Python', 'HTML', 'CSS', 'JavaScript', 'TypeScript',
  'React', 'MySQL', 'Git', 'Data Structures', 'Algorithms', 'OOPS'
]

const experience = [
  { role: 'Intern', company: 'P4U Health Care', period: '2025 (via TechVritti HACK TO INTERN)' },
]

const education = [
  { degree: 'B.E. Computer Science and Engineering', institution: 'Sambhram Institute of Technology, Bangalore (VTU)', year: '2022 - 2026, CGPA: 8.5' },
  { degree: 'Pre-University Education', institution: 'Jindal Girls PU College, Bangalore', year: '2020 - 2022, 90%' },
  { degree: 'High School', institution: 'Ebenezer St Thomas School, Nelamangala', year: '' },
]

const certificates = [
  '540-hour Application Developer (Web/Mobile) - NCVET PMKVY',
  'MySQL, Core Java21, HTML5, CSS3, JavaScript - Rooman Technologies',
  'Python Fundamentals - Great Learning Academy',
  'Blockchain Bootcamp - IDS Inc. & Bharat Blockchain Network',
]

const achievements = [
  '3rd Prize at HACK-A-IDEA, Atria Institute of Technology',
  'Internship offer from P4U Health Care (TechVritti 24-hour hackathon)',
  'Participated in SAP HackFest 2025, HACK-FEST, TJ-HackIT',
]

function ProfileContent() {
  const handleDownloadResume = () => {
    const content = `KEERTHANA S
+91-8971170206 | keerthanas1824@gmail.com

LinkedIn: https://www.linkedin.com/in/keerthana-s-b0540b279
GitHub: https://github.com/Keerthana-s-codes
LeetCode: https://leetcode.com/u/Keerthanacodes/

CAREER OBJECTIVE
To obtain a challenging position in a dynamic organization where I can utilize my technical skills, problem-solving abilities, and passion for software development.

EDUCATION
• B.E. CSE - Sambhram Institute of Technology, Bangalore (VTU) | 2022-2026 | CGPA: 8.5
• Pre-University - Jindal Girls PU College, Bangalore | 90%

TECHNICAL SKILLS
Programming: Java, Python | Web: HTML, CSS, JavaScript | Database: MySQL
Tools: Eclipse IDE, VS Code, Git/GitHub, MySQL Workbench

PROJECTS
• Medureon - Healthcare + Hospital efficiency platform (TypeScript)
• Banking Management System - Java, JDBC, MySQL
• Virtual Dressing Room - AI-powered try-on (Python, ML, AR)
• Student Productivity Tracker - React task management app
• Smart Student Utility Web App - Multi-feature student utilities`
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'Keerthana-S-Resume.txt'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className={styles.profile}>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>About Me</h2>
        <div className={styles.aboutCard}>
          <p className={styles.bio}>
            I'm Keerthana.S, a Final Year B.Tech student in Computer Science at Sambhram Institute of Technology, Bangalore. 
            I'm passionate about software development, data analytics, and solving complex problems. A proactive learner 
            who believes in continuous improvement, I've participated in multiple hackathons including Smart India Hackathon 
            and secured 3rd prize at HACK-A-IDEA. Open to internships and full-time opportunities.
          </p>
          <div className={styles.socialLinks}>
            <a href="https://www.linkedin.com/in/keerthana-s-b0540b279" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              LinkedIn
            </a>
            <a href="https://github.com/Keerthana-s-codes" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              GitHub
            </a>
            <a href="https://leetcode.com/u/Keerthanacodes/" target="_blank" rel="noopener noreferrer" aria-label="LeetCode">
              LeetCode
            </a>
          </div>
          <Button
            variant="primary"
            size="medium"
            onClick={handleDownloadResume}
          >
            📄 Download Resume
          </Button>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Technical Skills</h2>
        <div className={styles.skillsGrid}>
          {skills.map((skill, index) => (
            <span key={index} className={styles.skillTag}>
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Education</h2>
        <div className={styles.timeline}>
          {education.map((edu, index) => (
            <div key={index} className={styles.timelineItem}>
              <h3>{edu.degree}</h3>
              <p className={styles.company}>{edu.institution}</p>
              {edu.year && <p className={styles.period}>{edu.year}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Certifications</h2>
        <ul className={styles.list}>
          {certificates.map((cert, index) => (
            <li key={index}>{cert}</li>
          ))}
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Achievements</h2>
        <ul className={styles.list}>
          {achievements.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}

const Profile = withFadeIn(ProfileContent)
export default Profile
