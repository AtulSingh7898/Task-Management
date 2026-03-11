import { useState, useEffect, useRef } from 'react'
import styles from './TaskModal.module.css'

const DEFAULT = {
  title: '', description: '', status: 'pending',
  priority: 'medium', dueDate: '', tags: ''
}

export default function TaskModal({ task, onSave, onClose }) {
  const [form, setForm] = useState(DEFAULT)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const titleRef = useRef(null)
  const isEdit = !!task

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'pending',
        priority: task.priority || 'medium',
        dueDate: task.dueDate ? task.dueDate.split('T')[0] : '',
        tags: task.tags?.join(', ') || '',
      })
    } else {
      setForm(DEFAULT)
    }
    setTimeout(() => titleRef.current?.focus(), 50)
  }, [task])

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Title is required'
    else if (form.title.trim().length > 200) e.title = 'Max 200 characters'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSaving(true)
    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        status: form.status,
        priority: form.priority,
        dueDate: form.dueDate || null,
        tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
      }
      await onSave(payload)
    } catch (err) {
      setSaving(false)
    }
  }

  const set = (field) => (e) => {
    setForm(f => ({ ...f, [field]: e.target.value }))
    setErrors(er => ({ ...er, [field]: '' }))
  }

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2 className={styles.title}>{isEdit ? 'Edit Task' : 'New Task'}</h2>
          <button className={styles.close} onClick={onClose} aria-label="Close">✕</button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          {/* Title */}
          <div className="form-group">
            <label className="form-label">Title <span style={{color:'var(--red)'}}>*</span></label>
            <input
              ref={titleRef}
              className={`form-input ${errors.title ? 'error' : ''}`}
              type="text"
              placeholder="What needs to be done?"
              value={form.title}
              onChange={set('title')}
              maxLength={200}
            />
            {errors.title && <span className="form-error">{errors.title}</span>}
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Description <span className={styles.optional}>(optional)</span></label>
            <textarea
              className="form-input"
              rows={3}
              placeholder="Add more details…"
              value={form.description}
              onChange={set('description')}
              maxLength={2000}
              style={{resize:'vertical', minHeight:80}}
            />
          </div>

          {/* Row: Status + Priority */}
          <div className={styles.row}>
            <div className="form-group" style={{flex:1}}>
              <label className="form-label">Status</label>
              <select className="form-input" value={form.status} onChange={set('status')}>
                <option value="pending">⏳ Pending</option>
                <option value="completed">✅ Completed</option>
              </select>
            </div>

            <div className="form-group" style={{flex:1}}>
              <label className="form-label">Priority</label>
              <select className="form-input" value={form.priority} onChange={set('priority')}>
                <option value="low">🔵 Low</option>
                <option value="medium">🟡 Medium</option>
                <option value="high">🔴 High</option>
              </select>
            </div>
          </div>

          {/* Due Date */}
          <div className="form-group">
            <label className="form-label">Due Date <span className={styles.optional}>(optional)</span></label>
            <input
              className="form-input"
              type="date"
              value={form.dueDate}
              onChange={set('dueDate')}
              style={{colorScheme:'dark'}}
            />
          </div>

          {/* Tags */}
          <div className="form-group">
            <label className="form-label">Tags <span className={styles.optional}>(comma separated)</span></label>
            <input
              className="form-input"
              type="text"
              placeholder="e.g. work, urgent, design"
              value={form.tags}
              onChange={set('tags')}
            />
          </div>

          {/* Actions */}
          <div className={styles.actions}>
            <button type="button" className="btn btn-ghost" onClick={onClose} disabled={saving}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving
                ? <><span className="spinner" style={{width:15,height:15}} /> Saving…</>
                : isEdit ? 'Save Changes' : 'Create Task'
              }
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
