import { useState, useEffect } from 'react'

// La clave con la que guardaremos los datos en localStorage
const STORAGE_KEY = 'taskmaster_tasks'

function useTasks() {
  // Estado: el array de tareas
  // La función dentro de useState(() => ...) se llama "inicializador lazy"
  // Solo se ejecuta UNA VEZ al cargar el componente, no en cada render
  const [tasks, setTasks] = useState(() => {
    // Intentamos leer las tareas guardadas en localStorage
    const saved = localStorage.getItem(STORAGE_KEY)
    // Si hay datos guardados, los convertimos de texto JSON a un array de JS
    // Si no hay nada guardado, empezamos con un array vacío
    return saved ? JSON.parse(saved) : []
  })

  // Estado: indica si se está "guardando" una tarea (función async)
  const [saving, setSaving] = useState(false)

  // useEffect: se ejecuta cada vez que el array "tasks" cambia
  // Su trabajo es sincronizar el estado de React con localStorage
  useEffect(() => {
    // Convertimos el array de JS a texto JSON y lo guardamos
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    console.log('💾 Tareas guardadas en localStorage:', tasks)
  }, [tasks]) // El [tasks] se llama "array de dependencias" — solo se re-ejecuta si tasks cambia

  // Función ASINCRÓNICA que simula guardar en un servidor
  async function saveTaskAsync(newTask) {
    setSaving(true) // Activa el indicador de "guardando"
    console.log('⏳ Guardando tarea en el servidor...')

    // Simulamos una espera de 1 segundo (como si esperáramos la respuesta de un servidor)
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Agregamos la tarea al array de tareas
    setTasks((prevTasks) => [...prevTasks, newTask])

    setSaving(false) // Desactiva el indicador de "guardando"
    console.log('✅ Tarea guardada exitosamente:', newTask)
  }

  // Función para agregar una tarea
  function addTask(text) {
    const newTask = {
      id: Date.now(),       // Usamos el timestamp como ID único
      text: text,
      completed: false,
    }
    saveTaskAsync(newTask)
  }

  // Función SINCRÓNICA para marcar/desmarcar una tarea como completada
  function toggleComplete(id) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  // Función SINCRÓNICA para eliminar una tarea
  function deleteTask(id) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id))
  }

  // Retornamos todo lo que los componentes que usen este hook necesitarán
  return { tasks, saving, addTask, toggleComplete, deleteTask }
}

export default useTasks