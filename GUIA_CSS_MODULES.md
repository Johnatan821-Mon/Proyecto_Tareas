# TaskMaster con CSS Modules — Guía Paso a Paso para Estudiantes

## ¿Qué vamos a construir?

Una aplicación de lista de tareas llamada **TaskMaster**. Podrás agregar tareas, marcarlas como completadas, eliminarlas y las tareas se guardan automáticamente en el navegador (aunque recargues la página).

**Tecnologías que usaremos:**

- React + Vite (el proyecto)
- CSS Modules (estilos)
- react-router-dom (navegación entre páginas)
- localStorage (guardar datos en el navegador)

---

## Antes de empezar — Instala React DevTools

Instala la extensión **React Developer Tools** en tu navegador:

- [Chrome](https://chromewebstore.google.com/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)
- [Firefox](https://addons.mozilla.org/es/firefox/addon/react-devtools/)

Esta extensión te permite ver el estado interno de tu aplicación React en tiempo real directamente en el navegador.

---

## Paso 1 — Crear el proyecto con Vite

### ¿Qué es Vite?

Vite es una herramienta que nos ayuda a crear y ejecutar proyectos React de forma muy rápida. En lugar de configurar todo manualmente, Vite genera la estructura inicial por nosotros.

### Abre tu terminal y ejecuta

```bash
npm create vite@latest taskmaster-cssmodules -- --template react
```

**¿Qué hace este comando?**

- `npm create vite@latest` → descarga y ejecuta el generador de proyectos de Vite
- `taskmaster-cssmodules` → es el nombre de la carpeta que va a crear
- `-- --template react` → le dice que use la plantilla de React

### Ahora entra a la carpeta e instala las dependencias

```bash
cd taskmaster-cssmodules
npm install
```

**¿Qué hace `npm install`?**
Descarga todos los paquetes (librerías) que el proyecto necesita para funcionar. Estos se guardan en la carpeta `node_modules`.

### Abre el proyecto en VS Code

```bash
code .
```

### Ejecuta el servidor de desarrollo

```bash
npm run dev
```

**¿Qué hace `npm run dev`?**
Inicia un servidor local en tu computadora. Abre el navegador en:

```text
http://localhost:5173
```

Deberías ver la página de bienvenida de Vite + React.

> **DevTools — ¿Qué ver aquí?**
> Abre las herramientas de desarrollo (F12 o clic derecho → Inspeccionar).
> Ve a la pestaña **Components** (aparece solo si tienes React DevTools instalado).
> Verás los primeros componentes que Vite creó: `App`, etc.

---

## Paso 2 — Limpiar el proyecto base (Boilerplate)

Vite crea archivos de ejemplo que no necesitamos. Vamos a limpiarlos.

### Elimina estos archivos

```text
src/App.css
src/assets/react.svg
public/vite.svg
```

Puedes eliminarlos desde VS Code: clic derecho sobre el archivo → Delete.

### Configura `src/index.css`

Escribiremos un **reset básico de CSS** que normaliza los estilos entre navegadores. Borra todo el contenido actual y escribe esto:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, -apple-system, sans-serif;
  background-color: #f3f4f6;
  color: #1f2937;
}
```

**¿Por qué `box-sizing: border-box`?**
Por defecto, cuando un elemento tiene `width: 100px` y `padding: 10px`, el ancho real en pantalla es `120px`. Con `border-box`, el padding se incluye dentro del ancho declarado, lo que hace el layout mucho más predecible.

**¿Por qué `margin: 0` y `padding: 0`?**
Los navegadores tienen estilos predeterminados diferentes (márgenes en `<body>`, `<h1>`, listas, etc.). El reset los elimina para partir de una base consistente en todos los navegadores.

**¿Por qué `system-ui`?**
Usa la fuente del sistema operativo del usuario (San Francisco en Mac, Segoe UI en Windows, Roboto en Android). Sin configuración extra, la app se ve limpia y nativa en cualquier dispositivo.

### Reemplaza el contenido de `src/App.jsx`

Abre `src/App.jsx`, borra todo y escribe esto:

```jsx
function App() {
  return (
    <div>
      <h1>Hola TaskMaster</h1>
    </div>
  )
}

export default App
```

**¿Qué es JSX?**
JSX es la sintaxis especial de React que nos permite escribir HTML dentro de JavaScript. El navegador no entiende JSX directamente — Vite lo traduce automáticamente a JavaScript puro.

**¿Qué es `export default App`?**
Le dice a JavaScript que este componente puede ser importado desde otros archivos.

### Verifica en el navegador

Guarda el archivo (Ctrl + S). El navegador debería actualizarse automáticamente y mostrar "Hola TaskMaster". Esto se llama **Hot Module Replacement (HMR)** — Vite actualiza el navegador sin recargar toda la página.

> **DevTools — ¿Qué ver aquí?**
> En la pestaña **Components**, ahora solo verás un componente llamado `App` con el texto "Hola TaskMaster" adentro.

---

## Paso 3 — Configurar CSS Modules

### ¿Qué son los CSS Modules?

Los **CSS Modules** son una forma de escribir CSS donde las clases son **locales por defecto** — no pueden "escapar" al componente donde se definen ni colisionar con clases del mismo nombre en otros archivos.

> **Ventaja clave:** Puedes tener `.btn` en `TaskForm.module.css` y `.btn` en `TaskCard.module.css` y **nunca habrá conflicto** — son clases completamente independientes.

### ¿Necesito instalar algo?

**No.** Vite soporta CSS Modules de forma **nativa y automática**, sin ninguna configuración. Solo tienes que nombrar tus archivos CSS como `Componente.module.css` y Vite los procesará.

### Convención de nombres

| Archivo CSS normal | CSS Module |
| --- | --- |
| `Navbar.css` | `Navbar.module.css` |
| `TaskCard.css` | `TaskCard.module.css` |
| `App.css` | `App.module.css` |

La extensión `.module.css` es la señal que le indica a Vite que active el procesamiento de módulos.

### Cómo importar y usar un CSS Module

**1. Importas el archivo como un objeto JavaScript:**

```jsx
import styles from './App.module.css'
```

**2. Usas las clases como propiedades del objeto:**

```jsx
// En CSS normal escribirías:   className="wrapper"
// En CSS Modules escribes:
className={styles.wrapper}
```

**3. Para clases condicionales, usas template literals:**

```jsx
// Clase fija + clase condicional
className={`${styles.card} ${task.completed ? styles.cardCompleted : ''}`}
```

**¿Por qué `styles.cardCompleted` y no `styles.card-completed`?**
En CSS puedes escribir `.card-completed`, pero en JavaScript el guion no es válido en nombres de propiedades sin corchetes. Por eso en CSS Modules es convención usar **camelCase**: `.cardCompleted` en el CSS, `styles.cardCompleted` en el JSX.

### ¿Qué hace Vite con los nombres de clase?

Vite transforma los nombres de tus clases añadiendo un hash único para garantizar el aislamiento:

```text
.wrapper     →  ._wrapper_x7k2p_1
.title       →  ._title_x7k2p_2
.card        →  ._card_ab3cd_1
```

Estos son los nombres que realmente llegan al navegador. Dos componentes distintos pueden tener `.title` en su CSS, pero los hashes serán diferentes, por lo que nunca habrá conflicto.

> **DevTools — ¿Qué ver aquí?**
> En la pestaña **Elements** del navegador, selecciona cualquier elemento al que le hayas aplicado una clase de CSS Module. Verás el nombre transformado (con hash) en lugar del nombre que escribiste. En el panel de estilos de la derecha verás el CSS real que Vite generó.

### Crea `src/App.module.css`

Crea un nuevo archivo llamado `App.module.css` dentro de la carpeta `src/`:

```css
/* Usado en la verificación del Paso 3 y en los previews temporales */
.wrapper {
  min-height: 100vh;
  background-color: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
}

.title {
  font-size: 2.25rem;
  font-weight: 700;
  color: #2563eb;
}

/* Contenedor para los previews temporales (Pasos 7.5, 8.5, 9.5) */
.preview {
  max-width: 36rem;
  margin: 2.5rem auto 0;
  padding: 1.5rem;
}

.previewTitle {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1rem;
}
```

**¿Por qué definimos `.preview` y `.previewTitle` aquí?**
Los usaremos en los pasos intermedios (7.5, 8.5, 9.5) cuando montemos componentes de forma temporal en `App.jsx`. Al tener estas clases listas desde ahora, no tendremos que modificar el CSS más adelante.

### Actualiza `src/App.jsx` para usar el módulo

```jsx
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Hola TaskMaster</h1>
    </div>
  )
}

export default App
```

Guarda y verifica en el navegador. El texto "Hola TaskMaster" debe aparecer grande, en negrita y de color azul, centrado en la pantalla con fondo gris claro.

> **DevTools — ¿Qué ver aquí?**
> En la pestaña **Elements**, selecciona el `<div>`. Verás la clase transformada, algo como `_wrapper_1ab2c_1`. En el panel de estilos a la derecha verás el CSS que Vite generó a partir de tu `.module.css`.

---

## Paso 4 — Instalar react-router-dom

### ¿Qué es react-router-dom?

Es la librería oficial para manejar la navegación en React. Nos permite tener múltiples "páginas" (rutas) en una Single Page Application (SPA) sin recargar el navegador.

```bash
npm install react-router-dom
```

No hay nada más que configurar por ahora. Lo usaremos en el Paso 12 cuando conectemos todo.

---

## Paso 5 — Crear el componente Navbar

### ¿Qué es un componente?

Un componente es una función de JavaScript que retorna JSX (HTML). Es una pieza reutilizable de la interfaz. Puedes usarlo varias veces en diferentes partes de tu app.

### Crea la carpeta `src/components/`

Dentro de `src/`, crea una nueva carpeta llamada `components`.

### Crea `src/components/Navbar.module.css`

En CSS Modules, la convención es crear primero el archivo de estilos y luego el componente que lo usa:

```css
.nav {
  background-color: #2563eb;
  color: #ffffff;
  padding: 1rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.logo {
  font-size: 1.25rem;
  font-weight: 700;
}

.links {
  display: flex;
  gap: 1rem;
}

.link {
  color: #ffffff;
  text-decoration: none;
}

.link:hover {
  text-decoration: underline;
}
```

**¿Cómo funciona `.link:hover`?**
En CSS Modules puedes usar pseudo-clases (`:hover`, `:focus`, `:disabled`) directamente. Vite las procesa junto con la clase base y las aplica al mismo elemento hasheado.

### Crea el archivo `src/components/Navbar.jsx`

```jsx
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
```

**¿Qué es `import { Link } from 'react-router-dom'`?**
Importamos el componente `Link` de react-router-dom. `Link` funciona como una etiqueta `<a>` de HTML, pero sin recargar la página.

**¿Por qué hay dos archivos por componente?**
Esta es la convención de CSS Modules: el archivo CSS comparte nombre con el componente y siempre está en la misma carpeta. El CSS "pertenece" visualmente al componente — si borramos `Navbar.jsx`, también borramos `Navbar.module.css`.

> **Nota:** El Navbar no se verá correctamente aún porque las rutas no están configuradas. Lo conectaremos en el Paso 12.

---

## Paso 5.5 — Ver Navbar en DevTools (preview temporal)

Vamos a intentar montar `Navbar` en `App.jsx` para ver qué pasa.

### Primer intento — sin contexto de router

Modifica temporalmente `src/App.jsx` con esto:

```jsx
import Navbar from './components/Navbar'

function App() {
  return <Navbar />
}

export default App
```

Guarda el archivo. Abrirás el navegador y verás este error:

```text
Error: You should not use <Link> outside a <Router>
```

**¿Por qué ocurre este error?**
`Navbar` usa el componente `<Link>` de react-router-dom. `Link` necesita conocer el contexto del router para saber cómo manejar la navegación — sin ese contexto, no puede funcionar y React lanza un error. Este error te muestra **por qué `BrowserRouter` debe envolver toda la app**.

### Segundo intento — con BrowserRouter temporal

Añade `BrowserRouter` para proveer el contexto que `Link` necesita:

```jsx
import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar'
import styles from './App.module.css'

function App() {
  return (
    <BrowserRouter>
      <div className={styles.preview}>
        <h2 className={styles.previewTitle}>Preview — Navbar</h2>
        <Navbar />
      </div>
    </BrowserRouter>
  )
}

export default App
```

Guarda y abre el navegador. Ahora el Navbar se renderiza correctamente.

### Explora en DevTools — Navbar

1. Abre DevTools → pestaña **Components**
2. En el árbol verás:

   ```text
   App
     BrowserRouter
       Navbar
   ```

3. Haz clic en `Navbar` → no tiene props ni state — es un componente puramente visual
4. En la pestaña **Elements**, selecciona el `<nav>`. Verás las clases hasheadas como `_nav_x7k2p_1`, `_logo_x7k2p_2`, etc.
5. Haz clic en los links del Navbar — la URL cambia pero no pasa nada en la app porque no hay `Routes` definidas todavía

> Esto confirma que `BrowserRouter` habilita la navegación, pero las `Routes` son las que deciden **qué componente mostrar** según la URL. Los conectaremos en el Paso 12.

### Revierte `App.jsx` al estado anterior (Paso 5.5)

> **Importante:** Antes de pasar al Paso 6, vuelve `App.jsx` a su versión simple:

```jsx
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Hola TaskMaster</h1>
    </div>
  )
}

export default App
```

Guarda y verifica que el navegador vuelva a mostrar "Hola TaskMaster" antes de continuar.

---

## Paso 6 — Crear las páginas

### ¿Qué es una "página" en React?

En React no hay páginas reales — todo es un componente. La diferencia es que los componentes de "página" representan una vista completa que se muestra según la URL.

### Crea la carpeta `src/pages/`

Dentro de `src/`, crea una nueva carpeta llamada `pages`.

### Crea `src/pages/Home.module.css`

Definimos las clases que usaremos en la versión inicial de Home. En el Paso 11 añadiremos más clases para las estadísticas:

```css
.container {
  max-width: 42rem;
  margin: 2.5rem auto 0;
  padding: 1.5rem;
}

.title {
  font-size: 1.875rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: #6b7280;
  margin-bottom: 2rem;
}

.accent {
  color: #2563eb;
  font-weight: 600;
}
```

### Crea `src/pages/Home.jsx`

```jsx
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
```

**¿Qué es `{' '}`?**
Es un espacio en JSX. En JSX los espacios entre elementos a veces se pierden, por eso usamos `{' '}` para asegurarnos de que el espacio se muestre.

### Crea `src/pages/Tasks.module.css`

```css
.container {
  max-width: 42rem;
  margin: 2.5rem auto 0;
  padding: 1.5rem;
}

.title {
  font-size: 1.875rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.empty {
  color: #9ca3af;
}
```

### Crea `src/pages/Tasks.jsx`

Por ahora crearemos una versión simple. La completaremos más adelante:

```jsx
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
```

---

## Paso 6.5 — Ver las páginas en DevTools (preview temporal)

Las páginas son componentes como cualquier otro — se pueden montar en `App.jsx` para verlas de forma aislada. En este paso exploraremos qué es posible hacer sin el router.

### Montar Home de forma aislada

Modifica temporalmente `src/App.jsx` con esto:

```jsx
import Home from './pages/Home'

function App() {
  return <Home />
}

export default App
```

Guarda y abre el navegador. `Home` se renderiza sin error porque su versión actual **no usa `Link`** — es solo HTML y estilos. Puedes ver el contenido de la página perfectamente.

1. Abre DevTools → pestaña **Components**
2. El árbol muestra:

   ```text
   App
     Home
   ```

3. `Home` no tiene props ni state en esta versión — es un componente estático

### Montar Tasks de forma aislada

Cambia el import en `App.jsx`:

```jsx
import Tasks from './pages/Tasks'

function App() {
  return <Tasks />
}

export default App
```

`Tasks` también funciona sin error — su versión actual tampoco usa `Link`.

### ¿Puedo navegar entre las páginas?

**No.** Aunque puedes ver cada página en aislamiento, el usuario no tiene ningún mecanismo para pasar de una a otra. La única forma de cambiar de página en este momento es editar el código y reemplazar el import manualmente.

Esto es exactamente lo que resuelve el router:

- El usuario escribe `/tasks` en la URL → React muestra `Tasks`
- El usuario escribe `/` → React muestra `Home`
- Los links del `Navbar` cambian la URL sin recargar la página

Lo conectaremos todo en el Paso 12.

### Revierte `App.jsx` al estado anterior (Paso 6.5)

> **Importante:** Antes de pasar al Paso 7, vuelve `App.jsx` a su versión simple:

```jsx
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Hola TaskMaster</h1>
    </div>
  )
}

export default App
```

Guarda y verifica que el navegador vuelva a mostrar "Hola TaskMaster" antes de continuar.

---

## Paso 7 — Crear el componente TaskCard (Props)

### ¿Qué son las Props?

Las **props** (propiedades) son la forma en que un componente padre le pasa información a un componente hijo. Son como los parámetros de una función.

**Ejemplo:**

```jsx
// El padre pasa la información:
<TaskCard task={miTarea} onDelete={eliminar} />

// El hijo la recibe:
function TaskCard({ task, onDelete }) { ... }
```

### Crea `src/components/TaskCard.module.css`

```css
.card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  margin-bottom: 0.75rem;
  border-radius: 0.5rem;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  border: 1px solid #e5e7eb;
  background-color: #ffffff;
}

.cardCompleted {
  background-color: #f0fdf4;
  border-color: #bbf7d0;
}

.text {
  color: #374151;
  flex: 1;
}

.textCompleted {
  text-decoration: line-through;
  color: #9ca3af;
}

.actions {
  display: flex;
  gap: 0.5rem;
  margin-left: 1rem;
}

.btnComplete {
  font-size: 0.875rem;
  background-color: #22c55e;
  color: #ffffff;
  padding: 0.25rem 0.75rem;
  border-radius: 0.375rem;
  border: none;
  cursor: pointer;
}

.btnComplete:hover {
  background-color: #16a34a;
}

.btnDelete {
  font-size: 0.875rem;
  background-color: #ef4444;
  color: #ffffff;
  padding: 0.25rem 0.75rem;
  border-radius: 0.375rem;
  border: none;
  cursor: pointer;
}

.btnDelete:hover {
  background-color: #dc2626;
}
```

### Crea `src/components/TaskCard.jsx`

```jsx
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
```

**¿Qué recibe este componente?**

- `task` → un objeto con la información de la tarea: `{ id, text, completed }`
- `onComplete` → una función que se ejecuta cuando el usuario presiona "Listo"
- `onDelete` → una función que se ejecuta cuando el usuario presiona "Borrar"

**¿Cómo funciona la clase condicional?**

```jsx
className={`${styles.card} ${task.completed ? styles.cardCompleted : ''}`}
```

Esto es un template literal que combina dos clases:

- `styles.card` → siempre se aplica (fondo blanco, borde gris)
- `styles.cardCompleted` → solo se aplica si `task.completed` es `true` (fondo verde, borde verde)

Cuando `completed` es `false`, la segunda parte es una cadena vacía `''` y React simplemente no añade ninguna clase extra.

**¿Por qué el componente no modifica el estado directamente?**
Porque `TaskCard` no sabe nada del estado. Solo recibe datos (props) y avisa al padre cuando algo ocurre. Esto se llama **componente controlado** — el padre mantiene el control.

> **Nota:** `TaskCard` ya existe, pero todavía no está montado en ningún lugar de la app. Por eso en este momento **no aparece en DevTools**. En el Paso 7.5 lo conectaremos temporalmente para explorarlo.

---

## Paso 7.5 — Ver TaskCard en DevTools (preview temporal)

En desarrollo real, los componentes se prueban de forma aislada antes de conectarlos al sistema completo. Vamos a montar `TaskCard` directamente en `App.jsx` con datos de prueba.

### Modifica temporalmente `src/App.jsx`

Reemplaza el contenido actual de `App.jsx` con esto:

```jsx
import TaskCard from './components/TaskCard'
import styles from './App.module.css'

// Datos de prueba hardcodeados — simulamos dos tareas
const tareasPrueba = [
  { id: 1, text: 'Aprender React con Vite', completed: false },
  { id: 2, text: 'Instalar React DevTools', completed: true },
]

function App() {
  return (
    <div className={styles.preview}>
      <h2 className={styles.previewTitle}>Preview — TaskCard</h2>
      {tareasPrueba.map((tarea) => (
        <TaskCard
          key={tarea.id}
          task={tarea}
          onComplete={() => {}}
          onDelete={() => {}}
        />
      ))}
    </div>
  )
}

export default App
```

**¿Por qué `() => {}`?**
Son funciones vacías. `TaskCard` espera recibir `onComplete` y `onDelete` como funciones — si no las pasamos React lanzará un error al hacer clic. Por ahora solo queremos ver el componente, no la lógica real.

### Explora en DevTools — TaskCard

Guarda el archivo y abre el navegador. Deberías ver dos tarjetas: una pendiente (blanca) y una completada (verde con tachado).

1. Abre DevTools → pestaña **Components**
2. En el árbol verás:

   ```text
   App
     TaskCard   ← tarea pendiente
     TaskCard   ← tarea completada
   ```

3. Haz clic en el primer `TaskCard` → en el panel derecho verás bajo **props**:
   - `task: { id: 1, text: "Aprender React con Vite", completed: false }`
   - `onComplete: () => {}`
   - `onDelete: () => {}`
4. Haz clic en el segundo `TaskCard` → verás `task.completed: true`
5. En la pestaña **Elements**, selecciona la tarjeta verde. Verás clases con hash como `_card_abc123 _cardCompleted_abc123` — son las dos clases del módulo aplicadas simultáneamente

### Revierte `App.jsx` al estado anterior (Paso 7.5)

> **Importante:** Este montaje es temporal. Antes de pasar al Paso 8, vuelve `App.jsx` a su versión simple:

```jsx
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Hola TaskMaster</h1>
    </div>
  )
}

export default App
```

Guarda y verifica que el navegador vuelva a mostrar "Hola TaskMaster" antes de continuar.

---

## Paso 8 — Crear TaskForm con useState

### ¿Qué es useState?

`useState` es un **hook** de React. Un hook es una función especial que nos da acceso a características de React (como el estado) dentro de un componente funcional.

**Sintaxis:**

```jsx
const [valor, setValor] = useState(valorInicial)
```

- `valor` → el dato actual
- `setValor` → la función para cambiar ese dato
- `valorInicial` → el valor con el que empieza

Cuando llamas a `setValor(nuevoValor)`, React actualiza el valor **y vuelve a renderizar el componente** automáticamente.

### Crea `src/components/TaskForm.module.css`

```css
.form {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.input {
  flex: 1;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  padding: 0.5rem 1rem;
  font-size: 1rem;
  outline: none;
}

.input:focus {
  box-shadow: 0 0 0 2px #60a5fa;
  border-color: #60a5fa;
}

.btn {
  background-color: #2563eb;
  color: #ffffff;
  padding: 0.5rem 1.25rem;
  border-radius: 0.5rem;
  font-weight: 600;
  font-size: 1rem;
  border: none;
  cursor: pointer;
}

.btn:hover {
  background-color: #1d4ed8;
}

.btn:disabled {
  background-color: #93c5fd;
  cursor: not-allowed;
}
```

**¿Cómo funciona `.btn:disabled`?**
En CSS Modules puedes usar el pseudo-selector `:disabled` igual que en CSS normal. Cuando el atributo `disabled` está presente en el botón HTML, el navegador aplica este estilo automáticamente.

### Crea `src/components/TaskForm.jsx`

```jsx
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
```

**¿Qué hace `value={text}` y `onChange={(e) => setText(e.target.value)}`?**

Esto se llama **input controlado**:

- `value={text}` → el input siempre muestra lo que tiene el estado `text`
- `onChange` → cada vez que el usuario escribe algo, actualizamos el estado con `setText`

React siempre es la fuente de verdad del valor del input. Si el estado cambia, el input cambia. Si el input cambia, actualizamos el estado.

**¿Qué hace `event.preventDefault()`?**
Los formularios HTML normalmente recargan la página al hacer submit. `preventDefault()` cancela ese comportamiento para que React maneje el submit sin recargar.

**¿Qué es `saving`?**
Es una prop booleana que viene del padre. Cuando es `true` (se está guardando la tarea de forma asincrónica), el botón muestra "Guardando..." y se deshabilita.

> **Nota:** `TaskForm` ya existe, pero todavía no está montado en ningún lugar de la app. Por eso en este momento **no aparece en DevTools**. En el Paso 8.5 lo conectaremos temporalmente para explorar el estado en tiempo real.

---

## Paso 8.5 — Ver TaskForm en DevTools (preview temporal)

### Modifica temporalmente `src/App.jsx` — TaskForm

Reemplaza el contenido actual de `App.jsx` con esto:

```jsx
import TaskForm from './components/TaskForm'
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.preview}>
      <h2 className={styles.previewTitle}>Preview — TaskForm</h2>
      <TaskForm
        onAdd={() => {}}
        saving={false}
      />
    </div>
  )
}

export default App
```

**¿Por qué `onAdd={() => {}}` y `saving={false}`?**

- `onAdd` es la función que se llamará cuando el usuario haga submit — por ahora la dejamos vacía
- `saving={false}` → el botón estará habilitado y mostrará "Agregar" (si fuera `true` mostraría "Guardando...")

### Explora en DevTools — Estado de TaskForm

Guarda el archivo y abre el navegador. Verás el formulario con el input y el botón "Agregar".

1. Abre DevTools → pestaña **Components**
2. En el árbol verás:

   ```text
   App
     TaskForm
   ```

3. Haz clic en `TaskForm` → en el panel derecho verás bajo **hooks**:
   - `State: ""` (el estado inicial del input vacío)
4. **Empieza a escribir** algo en el input del navegador
5. Observa cómo el valor bajo **hooks → State** cambia **en tiempo real** con cada letra que escribes — esto es `useState` en acción
6. Borra todo el texto → el estado vuelve a `""`

> Esto es el **binding bidireccional**: el input controla el estado y el estado controla el input. React es siempre la fuente de verdad.

### Prueba `saving={true}`

Cambia `saving={false}` por `saving={true}` en `App.jsx`, guarda y observa:

- El botón muestra "Guardando..."
- El botón aparece deshabilitado (opaco) — el estilo `.btn:disabled` del módulo CSS se activa
- En la pestaña **Elements**, el botón tiene el atributo `disabled` en el HTML

Vuelve a `saving={false}` antes de continuar.

### Revierte `App.jsx` antes del Paso 9

> **Importante:** Antes de pasar al Paso 9, vuelve `App.jsx` a su versión simple:

```jsx
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Hola TaskMaster</h1>
    </div>
  )
}

export default App
```

Guarda y verifica que el navegador vuelva a mostrar "Hola TaskMaster" antes de continuar.

---

## Paso 9 — Crear el Custom Hook `useTasks`

### ¿Qué es un Custom Hook?

Un Custom Hook es una función de JavaScript que empieza con la palabra `use` y puede usar otros hooks de React adentro.

**¿Para qué sirve?**
Para extraer y reutilizar lógica. En lugar de poner todo el código de manejo de tareas dentro de un componente (que lo hace largo y difícil de leer), lo movemos a un hook separado.

### Crea la carpeta `src/hooks/`

Dentro de `src/`, crea una nueva carpeta llamada `hooks`.

### Crea `src/hooks/useTasks.js`

```js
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
```

**¿Qué es `useEffect`?**
`useEffect` es un hook que ejecuta código en respuesta a cambios. Recibe dos parámetros:

1. Una función con el código a ejecutar
2. Un array de dependencias — cuando los valores en este array cambian, React vuelve a ejecutar la función

En este caso, cada vez que el array `tasks` cambia, guardamos los datos en localStorage automáticamente.

**¿Qué es `localStorage`?**
Es un espacio de almacenamiento en el navegador donde puedes guardar texto (strings). Los datos persisten incluso si cierras y vuelves a abrir el navegador. Solo almacena strings, por eso usamos `JSON.stringify` (array → string) y `JSON.parse` (string → array).

**¿Qué es `async/await`?**

- `async` → marca una función como asincrónica (puede pausarse y continuar)
- `await` → pausa la ejecución hasta que una `Promise` termine
- `new Promise((resolve) => setTimeout(resolve, 1000))` → crea una promesa que se resuelve después de 1 segundo

**¿Por qué `setTasks((prevTasks) => [...prevTasks, newTask])`?**
Cuando el nuevo estado depende del estado anterior, pasamos una función en lugar de un valor directo. React nos garantiza que `prevTasks` siempre será el valor más reciente, evitando bugs de estado desactualizado.

> **Nota:** `useTasks` es un hook, no un componente — no aparece en DevTools directamente. En el Paso 9.5 montaremos una mini-app temporal para ver todos sus efectos en tiempo real.

---

## Paso 9.5 — Ver useTasks en DevTools (preview temporal)

### Modifica temporalmente `src/App.jsx` — useTasks

Reemplaza el contenido actual de `App.jsx` con esto:

```jsx
import useTasks from './hooks/useTasks'
import TaskForm from './components/TaskForm'
import TaskCard from './components/TaskCard'
import styles from './App.module.css'

function App() {
  const { tasks, saving, addTask, toggleComplete, deleteTask } = useTasks()

  return (
    <div className={styles.preview}>
      <h2 className={styles.previewTitle}>Preview — useTasks</h2>
      <TaskForm onAdd={addTask} saving={saving} />
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onComplete={toggleComplete}
          onDelete={deleteTask}
        />
      ))}
    </div>
  )
}

export default App
```

Esta es esencialmente la misma lógica que tendrá `Tasks.jsx` en el Paso 10 — estás viendo por adelantado cómo se conectan las piezas.

### Explora en DevTools — Console

1. Abre DevTools → pestaña **Console**
2. Cuando se cargue la app, verás de inmediato:

   ```text
   💾 Tareas guardadas en localStorage: []
   ```

   Esto ocurre porque `useEffect` se ejecuta una vez al montar el componente.
3. Escribe una tarea en el formulario y haz clic en **Agregar**
4. Observa la secuencia en consola:

   ```text
   ⏳ Guardando tarea en el servidor...
   ✅ Tarea guardada exitosamente: {id: ..., text: "...", completed: false}
   💾 Tareas guardadas en localStorage: [{...}]
   ```

5. El botón "Agregar" se deshabilita durante 1 segundo — el estilo `.btn:disabled` del CSS Module se activa

### Explora en DevTools — Application > Local Storage

1. DevTools → pestaña **Application**
2. Panel izquierdo: **Storage → Local Storage → <http://localhost:5173>**
3. Agrega una o dos tareas más
4. Verás la clave `taskmaster_tasks` con el array de tareas en formato JSON
5. **Recarga la página (F5)** — las tareas siguen ahí porque el hook las lee de localStorage al iniciar con el inicializador lazy de `useState`

### Explora en DevTools — Components

1. DevTools → pestaña **Components**
2. En el árbol verás:

   ```text
   App
     TaskForm
     TaskCard
     TaskCard
     ...
   ```

3. Haz clic en `App` → bajo **hooks** verás:
   - `State` (el array `tasks` del hook)
   - `State` (el booleano `saving`)
   - `Effect` (el `useEffect` que sincroniza con localStorage)
4. Marca una tarea como completada y observa cómo el array en **hooks → State** se actualiza
5. Elimina una tarea — el array se reduce

### Limpia localStorage antes de continuar

Antes de revertir, limpia los datos de prueba para empezar limpio en el Paso 10:

1. DevTools → **Application → Local Storage → <http://localhost:5173>**
2. Clic derecho sobre `taskmaster_tasks` → **Delete**
3. Recarga la página — la lista quedará vacía

### Revierte `App.jsx` antes del Paso 10

> **Importante:** Antes de pasar al Paso 10, vuelve `App.jsx` a su versión simple:

```jsx
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Hola TaskMaster</h1>
    </div>
  )
}

export default App
```

Guarda y verifica que el navegador vuelva a mostrar "Hola TaskMaster" antes de continuar.

---

## Paso 10 — Completar la página Tasks.jsx

Ahora conectamos el custom hook con los componentes `TaskForm` y `TaskCard`.

### Reemplaza el contenido de `src/pages/Tasks.module.css`

```css
.container {
  max-width: 42rem;
  margin: 2.5rem auto 0;
  padding: 1.5rem;
}

.title {
  font-size: 1.875rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: #6b7280;
  margin-bottom: 1.5rem;
}

.empty {
  text-align: center;
  color: #9ca3af;
  margin-top: 2.5rem;
}
```

### Reemplaza el contenido de `src/pages/Tasks.jsx`

```jsx
import useTasks from '../hooks/useTasks'
import TaskForm from '../components/TaskForm'
import TaskCard from '../components/TaskCard'
import styles from './Tasks.module.css'

function Tasks() {
  // Usamos nuestro custom hook — nos da el estado y las funciones
  const { tasks, saving, addTask, toggleComplete, deleteTask } = useTasks()

  // Calculamos cuántas tareas están completadas (función sincrónica)
  const completedCount = tasks.filter((task) => task.completed).length

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Mis Tareas</h2>

      {/* Estadística de tareas completadas */}
      <p className={styles.subtitle}>
        {completedCount} de {tasks.length} tareas completadas
      </p>

      {/* Formulario para agregar tareas */}
      <TaskForm onAdd={addTask} saving={saving} />

      {/* Lista de tareas */}
      {tasks.length === 0 ? (
        <p className={styles.empty}>
          No tienes tareas aún. ¡Agrega una! 🎉
        </p>
      ) : (
        <div>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onComplete={toggleComplete}
              onDelete={deleteTask}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Tasks
```

**¿Qué hace `tasks.map()`?**
`map` recorre el array de tareas y por cada tarea retorna un componente `TaskCard`. React renderiza todos esos componentes en pantalla.

**¿Por qué `key={task.id}`?**
React necesita identificar cada elemento de una lista de forma única para actualizarlos eficientemente. La `key` debe ser un valor único y estable (nunca uses el índice del array como key si la lista puede cambiar).

**¿Cómo funciona el flujo de datos?**

```text
useTasks()
  → tasks (array) → TaskCard recibe cada tarea como prop
  → addTask (función) → TaskForm la recibe como onAdd
  → toggleComplete → TaskCard la recibe como onComplete
  → deleteTask → TaskCard la recibe como onDelete
```

---

## Paso 11 — Completar la página Home.jsx

Actualizamos Home para mostrar estadísticas reales usando el custom hook.

### Reemplaza el contenido de `src/pages/Home.module.css`

```css
.container {
  max-width: 42rem;
  margin: 2.5rem auto 0;
  padding: 1.5rem;
}

.title {
  font-size: 1.875rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: #6b7280;
  margin-bottom: 2rem;
}

/* Cuadrícula de estadísticas */
.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
}

.statCard {
  border-radius: 0.75rem;
  padding: 1rem;
  text-align: center;
}

.statCardBlue {
  background-color: #dbeafe;
  border: 1px solid #bfdbfe;
}

.statCardGreen {
  background-color: #dcfce7;
  border: 1px solid #bbf7d0;
}

.statCardYellow {
  background-color: #fef9c3;
  border: 1px solid #fef08a;
}

.statNumber {
  font-size: 2.25rem;
  font-weight: 700;
}

.statNumberBlue  { color: #2563eb; }
.statNumberGreen { color: #16a34a; }
.statNumberYellow { color: #ca8a04; }

.statLabel {
  font-size: 0.875rem;
  color: #4b5563;
  margin-top: 0.25rem;
}

.link {
  display: inline-block;
  background-color: #2563eb;
  color: #ffffff;
  font-weight: 600;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  text-decoration: none;
}

.link:hover {
  background-color: #1d4ed8;
}
```

**¿Por qué `.statCardBlue`, `.statCardGreen`, `.statCardYellow` son clases separadas?**
Porque cada tarjeta tiene un color diferente. Las combinamos con la clase base `.statCard` usando template literals, igual que con `TaskCard`:

```jsx
className={`${styles.statCard} ${styles.statCardBlue}`}
```

Esto mantiene el CSS DRY: el padding, border-radius y text-align están en `.statCard` una sola vez, y solo el color varía en cada variante.

### Reemplaza el contenido de `src/pages/Home.jsx`

```jsx
import { Link } from 'react-router-dom'
import useTasks from '../hooks/useTasks'
import styles from './Home.module.css'

function Home() {
  const { tasks } = useTasks()

  const totalTasks = tasks.length
  const completedTasks = tasks.filter((task) => task.completed).length
  const pendingTasks = totalTasks - completedTasks

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>¡Bienvenido a TaskMaster!</h2>
      <p className={styles.subtitle}>Tu organizador de tareas personal.</p>

      {/* Tarjetas de estadísticas */}
      <div className={styles.stats}>
        <div className={`${styles.statCard} ${styles.statCardBlue}`}>
          <p className={`${styles.statNumber} ${styles.statNumberBlue}`}>{totalTasks}</p>
          <p className={styles.statLabel}>Total</p>
        </div>
        <div className={`${styles.statCard} ${styles.statCardGreen}`}>
          <p className={`${styles.statNumber} ${styles.statNumberGreen}`}>{completedTasks}</p>
          <p className={styles.statLabel}>Completadas</p>
        </div>
        <div className={`${styles.statCard} ${styles.statCardYellow}`}>
          <p className={`${styles.statNumber} ${styles.statNumberYellow}`}>{pendingTasks}</p>
          <p className={styles.statLabel}>Pendientes</p>
        </div>
      </div>

      <Link to="/tasks" className={styles.link}>
        Ver mis tareas →
      </Link>
    </div>
  )
}

export default Home
```

**¿Por qué las estadísticas se actualizan automáticamente?**
Porque `useTasks()` está conectado a `localStorage`. Cuando agregas o completas una tarea en la página Tasks, el estado se actualiza en localStorage. Cuando visitas Home, el hook lee desde localStorage y muestra los datos actualizados.

---

## Paso 12 — Conectar todo en App.jsx

Este es el paso final donde unimos todas las piezas con el Router.

### Configura `src/App.jsx` con React Router

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Tasks from './pages/Tasks'

function App() {
  return (
    // BrowserRouter: envuelve toda la app y habilita el sistema de rutas
    <BrowserRouter>
      {/* Navbar siempre está visible, sin importar la ruta */}
      <Navbar />

      {/* Routes: aquí definimos qué componente mostrar según la URL */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tasks" element={<Tasks />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
```

> **Nota:** En la versión final de `App.jsx` ya no importamos `App.module.css`. El fondo gris de la pantalla ahora viene del `body { background-color: #f3f4f6 }` que definimos en `index.css` — lo que nos muestra que un buen reset global puede reemplazar estilos que de otra forma repetiríamos en cada componente.

**¿Qué hace cada parte?**

- `BrowserRouter` → activa el sistema de rutas. Debe envolver TODA la aplicación.
- `Routes` → contenedor de rutas. Solo renderiza la ruta que coincide con la URL actual.
- `Route path="/"` → cuando la URL es `/`, muestra el componente `<Home />`
- `Route path="/tasks"` → cuando la URL es `/tasks`, muestra el componente `<Tasks />`
- `<Navbar />` está FUERA de `Routes` → siempre se muestra sin importar la ruta

**¿Por qué el Navbar va fuera de Routes?**
Porque queremos que aparezca en todas las páginas. Solo los componentes dentro de `Routes` cambian según la URL.

---

## Paso 13 — Verificación Final con DevTools

Ahora que la aplicación está completa, exploramos las herramientas del navegador.

### ¿Cómo abrir las DevTools?

- Windows/Linux: `F12` o `Ctrl + Shift + I`
- Mac: `Cmd + Option + I`

---

### 🔍 Pestaña Components (React DevTools)

1. Abre la app en el navegador en la página `/tasks`
2. Abre DevTools → pestaña **Components**
3. Verás el árbol de componentes:

```text
App
  BrowserRouter
    Navbar
    Routes
      Tasks
        TaskForm
        TaskCard
        TaskCard
        ...
```

1. Haz clic en `TaskForm` → en el panel derecho verás:
   - **hooks** → `State: ""` (el estado del input vacío)
   - Empieza a escribir algo en el input y observa cómo cambia en tiempo real

2. Haz clic en `TaskCard` → verás:
   - **props** → `task: {id, text, completed}`, `onComplete: fn()`, `onDelete: fn()`

---

### 🎨 Pestaña Elements — CSS Modules en acción

1. DevTools → pestaña **Elements**
2. Selecciona una tarjeta de tarea (`TaskCard`)
3. Observa las clases en el HTML — verás algo como:

   ```text
   class="_card_a1b2c_1"
   ```

   o si está completada:

   ```text
   class="_card_a1b2c_1 _cardCompleted_a1b2c_3"
   ```

4. En el panel de estilos de la derecha, verás el CSS real que Vite generó a partir de tu `.module.css`
5. Esto confirma que las clases están **aisladas por componente** — aunque `Tasks.module.css` también tiene `.container`, su hash es diferente al de `Home.module.css`

---

### 💾 Pestaña Application — localStorage

1. DevTools → pestaña **Application**
2. En el panel izquierdo: **Storage → Local Storage → <http://localhost:5173>**
3. Agrega una tarea en la app
4. Observa la clave `taskmaster_tasks` con el valor JSON
5. Recarga la página (F5) — las tareas siguen ahí ✓

Para limpiar las tareas: clic derecho sobre `taskmaster_tasks` → Delete, luego recarga.

---

### 🖥 Pestaña Console

1. DevTools → pestaña **Console**
2. Agrega una nueva tarea y observa:

```text
⏳ Guardando tarea en el servidor...
✅ Tarea guardada exitosamente: {id: ..., text: "...", completed: false}
💾 Tareas guardadas en localStorage: [...]
```

Esto te muestra el flujo completo de la función asincrónica: espera 1 segundo y luego actualiza el estado.

---

### ⚡ Pestaña Network (diferencia sync vs async)

1. DevTools → pestaña **Network**
2. Agrega una tarea — no verás ningún request de red porque `setTimeout` es local
3. Esto demuestra que nuestra función `saveTaskAsync` **simula** lo que en una app real sería un `fetch()` a una API

En una app real, aquí verías una petición HTTP con su duración, datos enviados y respuesta del servidor.

---

## Resumen de lo que aprendiste

| Concepto | ¿Qué hace? | ¿Dónde lo usamos? |
| --- | --- | --- |
| **Componente funcional** | Función que retorna JSX | Todos los archivos .jsx |
| **Props** | Datos que el padre pasa al hijo | `TaskCard` recibe `task`, `onDelete`, `onComplete` |
| **useState** | Maneja el estado local del componente | `TaskForm` (input), `useTasks` (array de tareas) |
| **useEffect** | Ejecuta código cuando cambia algo | `useTasks` → guarda en localStorage |
| **Custom Hook** | Función reutilizable con hooks | `useTasks.js` |
| **react-router-dom** | Navegación entre páginas | `App.jsx` (Routes), `Navbar` (Link) |
| **Función sincrónica** | Se ejecuta inmediatamente | `toggleComplete`, `deleteTask` |
| **Función asincrónica** | Espera antes de continuar | `saveTaskAsync` con async/await |
| **localStorage** | Guarda datos en el navegador | `useTasks.js` con `getItem`/`setItem` |
| **CSS Modules** | Estilos locales por componente | Un `.module.css` por cada `.jsx` |

---

## Estructura final del proyecto

```text
taskmaster-cssmodules/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Navbar.module.css
│   │   ├── TaskCard.jsx
│   │   ├── TaskCard.module.css
│   │   ├── TaskForm.jsx
│   │   └── TaskForm.module.css
│   ├── hooks/
│   │   └── useTasks.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.module.css
│   │   ├── Tasks.jsx
│   │   └── Tasks.module.css
│   ├── App.jsx
│   ├── App.module.css
│   ├── index.css
│   └── main.jsx
├── index.html
└── vite.config.js
```

¡Felicitaciones! Construiste la misma aplicación React con un sistema de estilos completamente diferente. 🎉
