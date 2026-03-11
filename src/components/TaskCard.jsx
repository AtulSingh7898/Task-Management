import { useState } from 'react'
import { format } from 'date-fns'
import styles from './TaskCard.module.css'

const PRIORITY_MAP = {
  low: { label: 'Low', cls: 'badge-low', dot: '🔵' },
  medium: { label: 'Medium', cls: 'badge-medium', dot: '🟡' },
  high: { label: 'High', cls: 'badge-high', dot: '🔴' },
}

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const [toggling, setToggling] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [confirm, setConfirm] = useState(false)

  const isCompleted = task.status === 'completed'
  const priority = PRIORITY_MAP[task.priority] || PRIORITY_MAP.medium

  const handleToggle = async () => {
    setToggling(true)
    try { await onToggle(task._id) }
    finally { setToggling(false) }
  }

  const handleDelete = async () => {
    if (!confirm) { setConfirm(true); return }
    setDeleting(true)
    try { await onDelete(task._id) }
    finally { setDeleting(false); setConfirm(false) }
  }

  const createdAt = task.createdAt ? format(new Date(task.createdAt), 'MMM d, yyyy') : '—'
  const dueDate = task.dueDate ? format(new Date(task.dueDate), 'MMM d') : null
  const isOverdue = task.isOverdue

  return (
    <div className={`${styles.card} ${isCompleted ? styles.completed : ''}`}>
      {/* Checkbox */}
      <button
        className={`${styles.check} ${isCompleted ? styles.checkDone : ''}`}
        onClick={handleToggle}
        disabled={toggling}
        title={isCompleted ? 'Mark as pending' : 'Mark as completed'}
        aria-label="Toggle task status"
      >
        {toggling ? <span className="spinner" style={{width:16,height:16}} /> : isCompleted ? '✓' : ''}
      </button>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.top}>
          <h3 className={`${styles.title} ${isCompleted ? styles.strikethrough : ''}`}>
            {task.title}
          </h3>
          <div className={styles.actions}>
            <button className={`btn btn-ghost btn-sm btn-icon ${styles.actionBtn}`} onClick={() => onEdit(task)} title="Edit task">
              ✎
            </button>
            <button
              className={`btn btn-sm btn-icon ${confirm ? 'btn-danger' : styles.deleteBtn}`}
              onClick={handleDelete}
              disabled={deleting}
              title={confirm ? 'Click again to confirm' : 'Delete task'}
              onBlur={() => setTimeout(() => setConfirm(false), 200)}
            >
              {deleting ? <span className="spinner" style={{width:14,height:14}} /> : confirm ? '?' : '✕'}
            </button>
          </div>
        </div>

        {task.description && (
          <p className={styles.desc}>{task.description}</p>
        )}

        <div className={styles.meta}>
          <span className={`badge ${isCompleted ? 'badge-completed' : 'badge-pending'}`}>
            {isCompleted ? '✓ Completed' : '● Pending'}
          </span>

          <span className={`badge ${priority.cls}`}>
            {priority.dot} {priority.label}
          </span>

          {task.tags?.length > 0 && task.tags.slice(0, 2).map(tag => (
            <span key={tag} className={styles.tag}>#{tag}</span>
          ))}

          <span className={styles.date}>Created {createdAt}</span>

          {dueDate && (
            <span className={`${styles.due} ${isOverdue ? styles.overdue : ''}`}>
              {isOverdue ? '⚠ ' : '📅 '}Due {dueDate}
            </span>
          )}

          {task.completedAt && (
            <span className={styles.date}>Done {format(new Date(task.completedAt), 'MMM d')}</span>
          )}
        </div>
      </div>
    </div>
  )
}
