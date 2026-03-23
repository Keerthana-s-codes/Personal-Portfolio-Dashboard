import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import { useTheme } from '../../context/ThemeContext'
import styles from './Layout.module.scss'

function Layout({ children }) {
  const { theme, toggleTheme } = useTheme()
  const [navOpen, setNavOpen] = useState(false)

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/projects', label: 'Projects' },
    { path: '/contact', label: 'Contact' },
    { path: '/dashboard', label: 'Dashboard' },
  ]

  const closeNav = () => setNavOpen(false)

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <NavLink to="/" className={styles.logo} onClick={closeNav}>
          Keerthana S
        </NavLink>

        <button
          className={styles.menuToggle}
          onClick={() => setNavOpen(!navOpen)}
          aria-label="Toggle menu"
          aria-expanded={navOpen}
        >
          <span className={navOpen ? styles.open : ''}></span>
          <span className={navOpen ? styles.open : ''}></span>
          <span className={navOpen ? styles.open : ''}></span>
        </button>

        <nav className={`${styles.nav} ${navOpen ? styles.navOpen : ''}`}>
          {navLinks.map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
              onClick={closeNav}
            >
              {label}
            </NavLink>
          ))}
          <button
            className={styles.themeToggle}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </nav>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Keerthana S · Bengaluru</p>
        <div className={styles.footerLinks}>
          <a href="https://www.linkedin.com/in/keerthana-s-b0540b279" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/Keerthana-s-codes" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="mailto:keerthanas1824@gmail.com">Email</a>
        </div>
      </footer>
    </div>
  )
}

export default Layout
