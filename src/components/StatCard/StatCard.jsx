import styles from './StatCard.module.scss'

function StatCard({ label, value, icon, delay = 0 }) {
  return (
    <div
      className={styles.card}
      style={{ animationDelay: `${delay}s` }}
    >
      <span className={styles.icon}>{icon}</span>
      <p className={styles.value}>{value}</p>
      <p className={styles.label}>{label}</p>
    </div>
  )
}

export default StatCard
