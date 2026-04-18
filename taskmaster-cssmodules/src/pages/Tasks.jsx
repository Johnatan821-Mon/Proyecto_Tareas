import styles from './Tasks.module.css'

function Tasks() {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Mis Tareas</h2>
      <p className={styles.empty}>Aquí aparecerán tus tareas...</p>
    </div>
  )
}

export default Tasks