import styles from './TaskCard.module.css'

function TaskCard({ task, onComplete, onDelete }) {
  return (
    <div className={`${styles.card} ${task.completed ? styles.cardCompleted : ''}`}>

      {/* Texto de la tarea */}
      <span className={`${styles.text} ${task.completed ? styles.textCompleted : ''}`}>
        {task.text}
      </span>

      {/* Botones de acción */}
      <div className={styles.actions}>
        <button
          onClick={() => onComplete(task.id)}
          className={styles.btnComplete}
        >
          {task.completed ? 'Deshacer' : '✓ Listo'}
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className={styles.btnDelete}
        >
          🗑 Borrar
        </button>
      </div>
    </div>
  )
}

export default TaskCard