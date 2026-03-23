import { useEffect, useState } from 'react'
import { useTheme } from '../../context/ThemeContext'
import withFadeIn from '../../hoc/withFadeIn'
import StatCard from '../../components/StatCard/StatCard'
import { projectsData } from '../../data/projectsData'
import styles from './Dashboard.module.scss'

const stats = [
  { label: 'GitHub Repos', value: 7, icon: '📁' },
  { label: 'Certifications', value: 5, icon: '🏆' },
  { label: 'Technologies', value: 12, icon: '🛠️' },
  { label: 'Hackathon Wins', value: 2, icon: '⭐' },
]

const recentActivities = [
  { id: 1, text: 'Updated Interactive Data Dashboard', time: 'Recently' },
  { id: 2, text: 'Participated in SAP HackFest 2025', time: '2025' },
  { id: 3, text: 'Secured 3rd Prize at HACK-A-IDEA', time: '2025' },
  { id: 4, text: 'Completed Medureon healthcare platform', time: '2025' },
]

function DashboardContent() {
  const { theme, toggleTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h1 className={styles.pageTitle}>Dashboard</h1>
        <div className={styles.themeSection}>
          <span className={styles.themeLabel}>Theme</span>
          <button
            className={styles.themeToggle}
            onClick={toggleTheme}
            aria-label={`Current: ${theme}. Switch to ${theme === 'light' ? 'dark' : 'light'}`}
          >
            <span className={theme === 'light' ? styles.active : ''}>☀️</span>
            <span className={theme === 'dark' ? styles.active : ''}>🌙</span>
          </button>
        </div>
      </div>

      <section className={styles.stats}>
        {stats.map((stat, index) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            icon={stat.icon}
            delay={mounted ? index * 0.1 : 0}
          />
        ))}
      </section>

      <div className={styles.grid}>
        <section className={styles.section}>
          <h2>Recent Projects</h2>
          <div className={styles.projectList}>
            {projectsData.slice(0, 3).map((project) => (
              <div key={project.id} className={styles.projectItem}>
                <span>{project.image}</span>
                <div>
                  <p className={styles.projectTitle}>{project.title}</p>
                  <p className={styles.projectCategory}>{project.category}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2>Recent Activity</h2>
          <ul className={styles.activityList}>
            {recentActivities.map((activity) => (
              <li key={activity.id} className={styles.activityItem}>
                <span className={styles.activityDot}></span>
                <div>
                  <p>{activity.text}</p>
                  <time>{activity.time}</time>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

const Dashboard = withFadeIn(DashboardContent)
export default Dashboard
