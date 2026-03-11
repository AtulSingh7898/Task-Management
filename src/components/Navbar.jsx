import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import styles from './Navbar.module.css'

export default function Navbar({ user }) {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const initials = user?.name
    ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : '?'

  return (
    <nav className={styles.nav}>
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <div className={styles.logo}>
          <span className={styles.logoIcon}>⬡</span>
          <span className={styles.logoText}>TaskFlow</span>
        </div>

        {/* Right side */}
        <div className={styles.right}>
          <div className={styles.userMenu} onClick={() => setOpen(o => !o)}>
            <div className={styles.avatar}>{initials}</div>
            <span className={`${styles.userName} hide-mobile`}>{user?.name}</span>
            <span className={styles.chevron}>{open ? '▲' : '▾'}</span>
          </div>

          {open && (
            <div className={styles.dropdown}>
              <div className={styles.dropdownInfo}>
                <div className={styles.dropdownName}>{user?.name}</div>
                <div className={styles.dropdownEmail}>{user?.email}</div>
              </div>
              <hr className="divider" style={{margin:'8px 0'}} />
              <button className={styles.logoutBtn} onClick={handleLogout}>
                ⎋ Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
