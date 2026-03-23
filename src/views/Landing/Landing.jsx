import { Link } from 'react-router-dom'
import withFadeIn from '../../hoc/withFadeIn'
import Button from '../../components/Button/Button'
import styles from './Landing.module.scss'

function LandingContent() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <p className={styles.greeting}>Hello, I'm</p>
        <h1 className={styles.title}>Keerthana S</h1>
        <p className={styles.subtitle}>
          Final Year CSE Student | Java Developer
        </p>
        <p className={styles.description}>
          A dedicated and enthusiastic B.E student from Sambhram Institute of Technology, Bangalore. 
          Passionate about Software Development. I build practical solutions using 
          Java, React, Python, and modern web technologies.
        </p>
        <div className={styles.ctaGroup}>
          <Link to="/projects">
            <Button variant="primary" size="large">
              View My Work
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" size="large">
              Get In Touch
            </Button>
          </Link>
        </div>
      </div>
      <div className={styles.heroVisual}>
        <div className={styles.gradientOrb}></div>
        <div className={styles.gridPattern}></div>
      </div>
    </section>
  )
}

const Landing = withFadeIn(LandingContent)
export default Landing
