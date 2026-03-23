import styles from './PageLoader.module.scss'

function PageLoader() {
  return (
    <div className={styles.loader} aria-label="Loading page">
      <div className={styles.spinner}></div>
      <p className={styles.text}>Loading...</p>
    </div>
  )
}

export default PageLoader
