import TaskCard from './TaskCard'
import styles from './TaskList.module.css'

export default function TaskList({ tasks, loading, onToggle, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className={styles.loading}>
        {[1, 2, 3].map(i => (
          <div key={i} className={styles.skeleton} style={{ animationDelay: `${i * 0.1}s` }} />
        ))}
      </div>
    )
  }

  if (!tasks.length) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>📋</div>
        <h3 className={styles.emptyTitle}>No tasks found</h3>
        <p className={styles.emptyText}>
          Create your first task by clicking <strong>New Task</strong> above.
        </p>
      </div>
    )
  }

  return (
    <div className={styles.list}>
      {tasks.map((task, i) => (
        <div key={task._id} style={{ animationDelay: `${i * 0.04}s` }} className="animate-fade">
          <TaskCard
            task={task}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </div>
      ))}
    </div>
  )
}
