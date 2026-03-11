import styles from './StatsBar.module.css'

export default function StatsBar({ summary }) {
  const completionRate = summary.total > 0
    ? Math.round((summary.completed / summary.total) * 100)
    : 0

  return (
    <div className={styles.bar}>
      <div className={styles.stat}>
        <span className={styles.number}>{summary.total}</span>
        <span className={styles.label}>Total</span>
      </div>
      <div className={styles.divider} />
      <div className={styles.stat}>
        <span className={`${styles.number} ${styles.amber}`}>{summary.pending}</span>
        <span className={styles.label}>Pending</span>
      </div>
      <div className={styles.divider} />
      <div className={styles.stat}>
        <span className={`${styles.number} ${styles.green}`}>{summary.completed}</span>
        <span className={styles.label}>Completed</span>
      </div>
      <div className={styles.divider} />
      <div className={styles.progressWrap}>
        <div className={styles.progressHeader}>
          <span className={styles.label}>Progress</span>
          <span className={styles.percent}>{completionRate}%</span>
        </div>
        <div className={styles.track}>
          <div className={styles.fill} style={{ width: `${completionRate}%` }} />
        </div>
      </div>
    </div>
  )
}
