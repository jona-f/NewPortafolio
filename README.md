# Jonathan Fajardo — Portfolio profesional

Portfolio en español construido con React 19, Vite, Tailwind CSS y CSS personalizado. Incluye PetMatch y Vianda App, trayectoria, servicios, tecnologías, contacto y CV PDF actualizado.

## Ejecutar localmente

```bash
npm ci
npm run dev
```

## Comprobar

```bash
npm run lint
npm run build
npm run preview
```

## Actualizar el repositorio existente

1. Guardá una copia de seguridad o creá una rama antes de reemplazar archivos.
2. Extraé el ZIP en la carpeta del portfolio existente; no borres la carpeta oculta `.git`.
3. Ejecutá `npm ci`, `npm run dev` y `npm run build`. Revisá el contenido y el CV.
4. Hacé commit y push a la rama conectada a Vercel cuando estés conforme.

La configuración original de Vite se conserva. Vercel debe usar el comando `npm run build` y la carpeta de salida `dist`.

## Personalización

- `src/App.jsx`: contenido, enlaces y estructuras.
- `src/index.css`: diseño, tipografía local y responsive.
- `public/cv-jfajardo.pdf`: CV.
- `index.html`: SEO, idioma y metadatos.

Los paneles de PetMatch y Vianda utilizan los iconos y las piezas promocionales entregadas por Jonathan, sin modificar sus imágenes. Los recursos se guardan en `public/apps/` y se pueden ampliar desde la galería.
