import styles from './Home.module.css'

function Home() {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>¡Bienvenido a TaskMaster!</h2>
      <p className={styles.subtitle}>
        Organiza tus tareas de forma sencilla. Ve a{' '}
        <span className={styles.accent}>Mis Tareas</span> para comenzar.
      </p>
    </div>
  )
}

export default Home