# Requisitos de versiones por proyecto

Antes de instalar dependencias y levantar cualquiera de los dos proyectos, verificá que tu entorno cumple los requisitos mínimos. Los errores más comunes en clase vienen de tener una versión de Node.js incompatible.

---

## Cómo verificar tu versión actual

```bash
node -v
npm -v
```

---

## Cómo actualizar Node.js

### Opción A — con `nvm` (recomendado)

```bash
nvm install 20
nvm use 20
```

Si no tenés `nvm` instalado: <https://github.com/nvm-sh/nvm#installing-and-updating>

### Opción B — descarga oficial

Descargá el instalador de Node.js 20 LTS desde: <https://nodejs.org/en/download>

---

---

## 📁 taskmaster — Vite 8 + Tailwind CSS v4

### Versiones mínimas requeridas

| Herramienta          | Versión mínima requerida       | Viene con              |
|----------------------|--------------------------------|------------------------|
| **Node.js**          | **20.19+** o **22.12+**        | —                      |
| **npm**              | **10+**                        | Node 20 LTS            |
| Vite                 | 8.x                            | `npm install`          |
| @tailwindcss/vite    | 4.x                            | `npm install`          |
| @vitejs/plugin-react | 6.x                            | `npm install`          |
| React / React DOM    | 19.x                           | `npm install`          |
| react-router-dom     | 7.x                            | `npm install`          |

> **¿Por qué Node 20.19+?** Vite 8 reemplazó Rollup + esbuild por **Rolldown + Oxc**, que son binarios nativos compilados exclusivamente para Node 20.19+ y 22.12+. No es una recomendación: si la versión es inferior, Vite 8 directamente no arranca.

---

### Error típico si tu Node.js es inferior a 20.19

Al correr `npm run dev` o incluso `npm install` verás algo como:

```text
Error: The module '/node_modules/rolldown-darwin-arm64/rolldown.darwin-arm64.node'
was compiled against a different Node.js version using NODE_MODULE_VERSION XX.
This version of Node.js requires NODE_MODULE_VERSION YY.

npm error code ELIFECYCLE
npm error errno 1
```

O directamente:

```text
npm warn EBADENGINE Unsupported engine {
npm warn EBADENGINE   package: 'vite@8.x.x',
npm warn EBADENGINE   required: { node: '>=20.19.0 || >=22.12.0' },
npm warn EBADENGINE   current: { node: 'v18.x.x', npm: '9.x.x' }
npm warn EBADENGINE }
```

**Solución:** actualizar Node.js a 20.19+ siguiendo las instrucciones al inicio de este archivo.

---

### ¿Qué cambios se necesitan si solo tenés Node 18?

Si no podés actualizar Node.js, podés correr el proyecto bajando **únicamente** las versiones de Vite y su plugin de React. El resto del código (configuración, estilos, componentes) **no cambia**.

#### Cambios en `package.json`

Reemplazá estas dos dependencias en `devDependencies`:

```diff
- "vite": "^8.0.4",
+ "vite": "^6.0.5",

- "@vitejs/plugin-react": "^6.0.1",
+ "@vitejs/plugin-react": "^4.3.4",
```

Después de editar el archivo, borrá `node_modules` y volvé a instalar:

```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

#### ¿Qué NO cambia?

| Archivo / Carpeta          | ¿Cambia? | Motivo                                                  |
|----------------------------|----------|---------------------------------------------------------|
| `vite.config.js`           | ❌ No    | La API de plugins es idéntica entre Vite 6 y Vite 8     |
| `@tailwindcss/vite` (v4)   | ❌ No    | Compatible con Vite 5, 6 y 8                            |
| `src/index.css`            | ❌ No    | Tailwind v4 no depende de la versión de Vite            |
| Todos los `.jsx`           | ❌ No    | React 19 no cambia entre versiones de Vite              |
| `react-router-dom`         | ❌ No    | No depende de Vite                                      |
| `eslint.config.js`         | ❌ No    | No depende de Vite                                      |

---

---

## 📁 taskmaster-cssmodules — Vite 6 + CSS Modules

### Versiones mínimas requeridas (cssmodules)

| Herramienta          | Versión mínima requerida              | Viene con              |
|----------------------|---------------------------------------|------------------------|
| **Node.js**          | **18.0+** (recomendado **20+**)       | —                      |
| **npm**              | **9+**                                | Node 18 LTS            |
| Vite                 | 6.x                                   | `npm install`          |
| @vitejs/plugin-react | 4.x                                   | `npm install`          |
| React / React DOM    | 19.x                                  | `npm install`          |
| react-router-dom     | 7.x                                   | `npm install`          |

> **Nota sobre Node 18:** técnicamente funciona, pero Node 18 llegó a su **End of Life en marzo de 2025** — ya no recibe parches de seguridad. Se recomienda fuertemente usar Node 20 LTS o superior.
>
> **CSS Modules** es una funcionalidad nativa de Vite: no requiere ninguna dependencia extra.

---

### Error típico si tu Node.js es inferior a 18

```text
SyntaxError: Unexpected token '?'
    at wrapSafe (internal/modules/cjs/loader.js:915:16)
```

O:

```text
npm warn EBADENGINE Unsupported engine {
npm warn EBADENGINE   package: 'vite@6.x.x',
npm warn EBADENGINE   required: { node: '>=18.0.0' },
npm warn EBADENGINE   current: { node: 'v16.x.x', npm: '8.x.x' }
npm warn EBADENGINE }
```

**Solución:** actualizar Node.js a 20 LTS siguiendo las instrucciones al inicio de este archivo.

---

---

## Comparativa rápida

| Característica        | taskmaster            | taskmaster-cssmodules  |
|-----------------------|-----------------------|------------------------|
| Bundler               | Vite **8**            | Vite **6**             |
| CSS                   | Tailwind CSS v4       | CSS Modules            |
| Node.js mínimo        | **20.19+** o 22.12+   | **18+** (rec. 20+)     |
| npm mínimo            | **10+**               | **9+**                 |
| Motor interno de Vite | Rolldown + Oxc        | Rollup + esbuild       |
| Configuración extra   | Plugin Tailwind       | Ninguna (nativo)       |
