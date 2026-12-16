# Ser maestrIA · Donde la vocación se encuentra con la innovación

Sitio de Ser maestrIA con la memoria del programa de acompañamiento a las escuelas de Arias (Córdoba): talleres, voces de la comunidad, encuesta diagnóstica, galería, materiales digitales y contacto.

## Estructura del proyecto

```
index.html              Página principal (estructura y textos fijos)
css/styles.css          Estilos: colores, tipografías, diseño adaptable
js/datos.js             Datos: talleres, comentarios, encuesta y portadas
js/app.js               Funcionamiento: carrusel, fichas, filtros, galería
img/talleres/           Fotos de cada taller (una carpeta por taller; "-mini" = miniatura)
img/ebooks/             Portadas de los ebooks
img/texturas/           Fondos de papel, niebla, degradés y cintas
img/logo/               Isotipo y logo de Ser maestrIA
img/equipo/             Foto de Elsa y Ale
.nojekyll               Hace que GitHub Pages publique los archivos tal cual
```

## Publicar en GitHub Pages

1. En GitHub, creá un repositorio nuevo (por ejemplo, `sermaestria`) y marcalo como **Public**.
2. Entrá al repositorio, tocá **Add file → Upload files** y arrastrá **todo el contenido** de esta carpeta: `index.html`, `README.md`, `.nojekyll` y las carpetas `css`, `js` e `img`. Así se conservan las carpetas.
3. Tocá **Commit changes**.
4. Andá a **Settings → Pages**. En **Source** elegí **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`, y guardá.
5. En uno o dos minutos el sitio queda en `https://TU-USUARIO.github.io/sermaestria/`.

## Editar

- **Textos de un taller, comentarios o encuesta:** `js/datos.js`.
- **Agregar una foto a un taller:** guardala en su carpeta de `img/talleres/`, en JPG de unos 800 px de ancho, más una miniatura de unos 360 px que termine en `-mini.jpg`. Después sumala al campo `fot` de ese taller en `js/datos.js`, con su texto alternativo.
- **Cambiar una portada de ebook:** reemplazá el archivo en `img/ebooks/` y mantené el mismo nombre.
- **Colores y tipografías:** al principio de `css/styles.css`.

## Criterios acordados

- No se muestran fechas ni horas de capacitación.
- No se publican nombres ni DNI de las planillas; la asistencia aparece solo como cantidades por rol.
- Los comentarios de Voces se transcriben tal cual fueron escritos.

## Requisitos

- No necesita servidor ni instalación. También se puede abrir con doble clic en `index.html`.
- Usa conexión a Internet para las tipografías de Google (Poppins, Nunito Sans y Caveat).
- Los botones de materiales, autoevaluaciones y fotos abren carpetas de Google Drive, que tienen que estar compartidas como "Cualquier persona con el enlace".
