import { useState } from 'react'
import styles from './TaskForm.module.css'

function TaskForm({ onAdd, saving }) {
  // Estado local: el texto que el usuario escribe en el input
  const [text, setText] = useState('')

  // Esta función se ejecuta cuando el usuario envía el formulario
  function handleSubmit(event) {
    event.preventDefault() // Evita que la página se recargue

    if (text.trim() === '') return // No agregar tareas vacías

    onAdd(text)      // Llama la función del padre pasando el texto
    setText('')      // Limpia el input después de agregar
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Escribe una nueva tarea..."
        className={styles.input}
      />
      <button
        type="submit"
        disabled={saving}
        className={styles.btn}
      >
        {saving ? 'Guardando...' : 'Agregar'}
      </button>
    </form>
  )
}

export default TaskForm