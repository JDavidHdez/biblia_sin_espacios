# 📖 Biblia Reina Valera 1960

Aplicación web ligera para leer la Biblia en español, presentada con una estética de pergamino antiguo y tipografía gótica. Permite navegar entre todos los libros del Antiguo y Nuevo Testamento, cambiar de versión y ajustar el tamaño de letra para una lectura cómoda.

## ✨ Características

- 📜 **Interfaz tipo pergamino**: textura de papiro envejecido, bordes desgastados, marco ornamental y esquinas decorativas en SVG.
- 📚 **66 libros** disponibles (Antiguo y Nuevo Testamento) con buscador por nombre.
- 🔄 **Múltiples versiones** de la Biblia (Reina Valera 1960 por defecto, Reina Valera 1995, NVI, DHH, PDT y otras que la API añada).
- 📖 **Lectura continua**: los capítulos se cargan secuencialmente y se anexan al texto sin reemplazar lo ya leído.
- 🔍 **Tamaño de letra ajustable** entre 12 y 60 pt.
- 🎨 **Tipografías cuidadas**: UnifrakturMaguntia (gótica), IM Fell English (cuerpo) y Cinzel (etiquetas), todas vía Google Fonts.
- 📱 Diseño responsive que se adapta a la ventana del navegador.

## 🛠️ Tecnologías

- **HTML5** — estructura semántica.
- **CSS3** — variables, gradientes, texturas con `repeating-linear-gradient`, `radial-gradient`, animaciones y `flexbox`.
- **JavaScript (ES2017+)** — `async`/`await`, `fetch` API, manipulación dinámica del DOM.
- **SVG inline** — esquinas y íconos decorativos.
- **Google Fonts** — UnifrakturMaguntia, IM Fell English y Cinzel.
- **API pública** [bible-api.deno.dev](https://bible-api.deno.dev) — fuente de los textos bíblicos en español:
  - `GET /api/versions` — lista de versiones disponibles.
  - `GET /api/book/{slug}` — información del libro (cantidad de capítulos, testamento).
  - `GET /api/read/{version}/{slug}/{capitulo}` — versículos de un capítulo.

## 📁 Estructura del proyecto

```
Biblia/
├── index.html    # Marcado y enlaces a los recursos
├── styles.css    # Estilos visuales y de pergamino
├── app.js        # Lógica de la aplicación y consumo de la API
└── README.md     # Este archivo
```

## 🚀 Cómo usar

1. Clona o descarga el proyecto.
2. Abre `index.html` directamente en un navegador moderno (Chrome, Firefox, Edge, Safari).
3. Pulsa el botón con la estrella en la esquina inferior derecha para abrir el menú.
4. Elige la versión de la Biblia, ajusta el tamaño de letra y selecciona un libro.

> ℹ️ Se requiere conexión a internet para consultar la API y cargar las fuentes.

## 👤 Creador

**Ing. David Hernández**
