import { Link } from 'react-router-dom'
import styles from './Navbar.module.css'

function Navbar() {
  return (
    <nav className={styles.nav}>
      <h1 className={styles.logo}>📝 TaskMaster</h1>
      <div className={styles.links}>
        <Link to="/" className={styles.link}>Inicio</Link>
        <Link to="/tasks" className={styles.link}>Mis Tareas</Link>
      </div>
    </nav>
  )
}

export default Navbar