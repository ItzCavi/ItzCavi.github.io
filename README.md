# David — portafolio de David Carvajal

Portafolio personal con forma de buscador clásico. Cualquier búsqueda lleva a una página de resultados; cada resultado es una página con información de David: perfil, hoja de vida, videojuegos, machine learning, simulación de sistemas, arquitectura de software, desarrollo web y móvil, habilidades y contacto.

Sitio 100 % estático (HTML, CSS y JavaScript sin dependencias ni compilación), pensado para **GitHub Pages** (gratis).

## Estructura

```
index.html              inicio (logo + caja de búsqueda)
buscar.html             página de resultados (?q=consulta&cat=categoria)
sobre-mi.html ...       una página por tema
proyectos/reto1.html    analizador de modelos de regresión
assets/js/data.js       ← contenido del buscador: títulos, resúmenes, palabras clave y enlaces de descarga
assets/js/app.js        lógica del buscador
assets/css/style.css    estilos (modo claro y oscuro automático)
assets/docs/            hoja de vida en PDF
```

Para añadir una página nueva: crea el `.html` copiando una existente y agrega una entrada en `paginas` dentro de `assets/js/data.js`.

## Publicar en GitHub Pages

1. Crea un repositorio llamado `ItzCavi.github.io` (así la URL queda `https://itzcavi.github.io`).
2. Sube estos archivos a la rama `main`.
3. En **Settings → Pages**, elige *Deploy from a branch*, rama `main`, carpeta `/ (root)`.

## Descargas de los juegos

GitHub no acepta archivos de más de 100 MB dentro del repositorio, así que los juegos van en un **Release**:

1. En el repositorio, **Releases → Draft a new release**, etiqueta `v1.0`.
2. Adjunta `SoccerRandom.exe`, `soccer-random.zip` y `bit_a_bit.apk` (hasta 2 GB por archivo).
3. Publica. Los botones del sitio apuntan a `releases/latest/download/<archivo>`; si el repositorio tiene otro nombre, cambia `REPO` en `assets/js/data.js`.
