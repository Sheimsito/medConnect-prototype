# MedConnect

> Prototipo frontend de plataforma de conexión médica — construido con Vite + Vanilla JS.

---

## Descripción

**MedConnect** es un prototipo de interfaz web que conecta pacientes con profesionales de la salud. Este repositorio contiene únicamente el frontend del proyecto, desarrollado como prueba de concepto.

---

## Stack tecnológico

| Tecnología | Versión |
|---|---|
| [Vite](https://vitejs.dev/) | ^5.x |
| JavaScript (Vanilla) | ES2022+ |
| HTML5 / CSS3 / TAILWIND | — |

---

## Cómo correr el prototipo

### Prerrequisitos

Asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) **v18 o superior**
- [npm](https://www.npmjs.com/) **v9 o superior**

Puedes verificar tus versiones con:

```bash
node -v
npm -v
```

### Instalación y ejecución

```bash
# 1. Clona el repositorio
git clone https://github.com/tu-usuario/medconnect.git
cd medconnect

# 2. Instala las dependencias
npm install

# 3. Corre el servidor de desarrollo
npm run dev
```

Una vez corriendo, abre tu navegador en:

```
http://localhost:5173
```

---

## Estructura del proyecto

```
medconnect/
├── public/             # Archivos estáticos (favicon, imágenes, etc.)
├── src/
│   ├── assets/         # Recursos (íconos, fuentes, imágenes)
│   ├── styles/         # Archivos CSS
│   ├── scripts/        # Módulos JavaScript
│   └── main.js         # Punto de entrada principal
│-- views/
    │ Las pantallas
├── index.html          # HTML principal
├── vite.config.js      # Configuración de Vite
└── package.json
```

---

##Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo con hot reload |
| `npm run build` | Genera el build de producción en `/dist` |
| `npm run preview` | Previsualiza el build de producción localmente |

---

## Notas importantes

- Este es un **prototipo frontend** — no tiene backend ni base de datos conectada.
- Los datos mostrados son estáticos o mockeados para fines de demostración.
---


## Licencia

Este proyecto es un prototipo académico/demostrativo. Todos los derechos reservados.
