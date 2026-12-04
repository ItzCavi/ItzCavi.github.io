/* Contenido del buscador. Edita aquí para añadir páginas o cambiar enlaces. */
window.SITE = {
  persona: {
    nombre: "David Carvajal",
    titulo: "Ingeniero de Sistemas en formación · Desarrollador de software",
    ciudad: "Medellín, Colombia",
    email: "David.carvajalvil@gmail.com",
    github: "https://github.com/ItzCavi",
    usuario: "ItzCavi",
    linkedin: "https://www.linkedin.com/in/david-c-63685625b/"
  },

  /* Descargas pesadas: GitHub Pages no admite archivos de más de 100 MB,
     así que los juegos se publican como "Release" del repositorio.
     Cambia REPO si el repositorio tiene otro nombre. */
  descargas: (function () {
    var REPO = "ItzCavi/ItzCavi.github.io";
    var base = "https://github.com/" + REPO + "/releases/latest/download/";
    return {
      soccerExe: base + "SoccerRandom.exe",
      soccerZip: base + "soccer-random.zip",
      bitApk: base + "bit_a_bit.apk",
      releases: "https://github.com/" + REPO + "/releases/latest"
    };
  })(),

  /* Pestañas sobre la caja de búsqueda */
  pestanas: [
    { id: "web", nombre: "Todo" },
    { id: "proyectos", nombre: "Proyectos" },
    { id: "juegos", nombre: "Videojuegos" },
    { id: "cv", nombre: "Hoja de vida", url: "hoja-de-vida.html" }
  ],

  imagenes: [
    { src: "assets/img/sr-partida.jpg", titulo: "SoccerRandom: configurar partida", pag: "videojuegos.html#soccerrandom", dim: "900 × 502", peso: "92k", claves: "soccer random juego videojuego godot futbol" },
    { src: "assets/img/sr-controles.jpg", titulo: "SoccerRandom: controles", pag: "videojuegos.html#soccerrandom", dim: "900 × 502", peso: "109k", claves: "soccer random juego controles teclado" },
    { src: "assets/img/sr-ranking.jpg", titulo: "SoccerRandom: ranking", pag: "videojuegos.html#soccerrandom", dim: "900 × 502", peso: "80k", claves: "soccer random juego ranking puntajes" },
    { src: "assets/img/ml-comparacion.jpg", titulo: "Comparación de modelos de impago", pag: "machine-learning.html#mlops", dim: "2628 × 1188", peso: "303k", claves: "machine learning modelos graficos roc curva impago credito" },
    { src: "assets/img/tripbalance.png", titulo: "Logo de TripBalance", pag: "arquitectura.html#hexagonal", dim: "236 × 300", peso: "40k", claves: "tripbalance arquitectura hexagonal logo viaje" }
  ],

  /* Fechas del último cambio de cada proyecto */
  noticias: [
    { fecha: "17 nov 2026", titulo: "Franchise Manager ya se levanta con un solo comando de Docker Compose", pag: "desarrollo-web.html#franchise", fuente: "GitHub · franchise-app", resumen: "La API en .NET 8, la base de datos SQL Server y el frontend en React arrancan juntos con docker compose up." },
    { fecha: "4 nov 2026", titulo: "La regresión logística gana la comparación de modelos de impago", pag: "machine-learning.html#mlops", fuente: "GitHub · mlops_repo_DCV", resumen: "Cinco modelos evaluados con AUC-PR por el desbalance de clases; el elegido triplica la línea base." },
    { fecha: "13 oct 2026", titulo: "SoccerRandom: un juego de porteros movido por generadores pseudoaleatorios", pag: "videojuegos.html#soccerrandom", fuente: "Modelamiento y Simulación", resumen: "Cuadrado Medio y Congruencial Lineal programados desde cero en Godot 4." },
    { fecha: "12 nov 2025", titulo: "TripBalance se refactoriza a arquitectura hexagonal", pag: "arquitectura.html#hexagonal", fuente: "GitHub · arquitectura-refactorin", resumen: "Cuatro patrones de diseño: Builder, Adapter, Observer y Strategy." },
    { fecha: "11 nov 2025", titulo: "Automatizan la legalización de descuentos estudiantiles con APIs de Google", pag: "desarrollo-web.html#descuentos", fuente: "GitHub · descuentos", resumen: "Formularios, Drive y Sheets conectados con Node.js." },
    { fecha: "15 may 2025", titulo: "QuickBite, app móvil de pedidos con Ionic y Angular", pag: "desarrollo-web.html#quickbite", fuente: "GitHub · QuickBite", resumen: "Filtro por categorías y empaquetado con Capacitor." }
  ],

  /* Columna de "enlaces patrocinados" */
  anuncios: [
    { titulo: "¿Buscas desarrollador?", texto: "Ingeniero de Sistemas con proyectos en .NET, React, Python y Unity.", url: "hoja-de-vida.html", ver: "david/hoja-de-vida" },
    { titulo: "Juega SoccerRandom gratis", texto: "Ataja penaltis en un arcade hecho en Godot 4. Para Windows.", url: "videojuegos.html#soccerrandom", ver: "david/videojuegos" },
    { titulo: "Escríbele a David", texto: "Disponible para prácticas, empleo y proyectos en Medellín o remoto.", url: "contacto.html", ver: "david/contacto" }
  ],

  paginas: [
    {
      url: "sobre-mi.html", peso: "9k", ruta: "sobre-mi", cat: ["perfil"],
      titulo: "David Carvajal — Ingeniero de Sistemas en formación | Sobre mí",
      resumen: "Estudiante de décimo semestre de Ingeniería de Sistemas en la Universidad Católica Luis Amigó (Medellín). Desarrollo web, móvil, videojuegos y machine learning.",
      claves: "david carvajal sobre mi quien informacion personal perfil biografia estudiante ingenieria sistemas medellin colombia luis amigo david itzcavi",
      enlaces: [["Perfil", "sobre-mi.html#perfil"], ["Educación", "sobre-mi.html#educacion"], ["Idiomas", "sobre-mi.html#idiomas"]]
    },
    {
      url: "hoja-de-vida.html", peso: "7k", ruta: "hoja-de-vida", cat: ["descargas"],
      titulo: "Hoja de vida de David Carvajal (PDF) — Descargar CV",
      resumen: "Descarga la hoja de vida actualizada en PDF o léela en línea: perfil, proyectos destacados, tecnologías, educación e idiomas.",
      claves: "hoja de vida cv curriculum resume pdf descargar contratar empleo trabajo practica practicas",
      enlaces: [["Descargar PDF", "assets/docs/Hoja_de_vida_David_Carvajal.pdf"], ["Ver en línea", "hoja-de-vida.html#visor"]]
    },
    {
      url: "videojuegos.html", peso: "11k", ruta: "videojuegos", cat: ["proyectos", "juegos"],
      titulo: "Videojuegos: SoccerRandom (Godot) y Bit a Bit (Unity, Android)",
      resumen: "Juegos creados por David: SoccerRandom, un arcade de porteros en Godot 4 para Windows, y Bit a Bit, un juego en Unity para Android. Descargas incluidas.",
      claves: "videojuegos juegos pseudoaleatorios aleatorio penaltis game games godot unity c# gdscript android apk exe windows soccer random futbol portero bit a bit descargar jugar",
      enlaces: [["¿Qué es SoccerRandom?", "videojuegos.html#que-es-soccerrandom"], ["SoccerRandom", "videojuegos.html#soccerrandom"], ["Bit a Bit", "videojuegos.html#bitabit"], ["Descargas", "videojuegos.html#descargas"]]
    },
    {
      url: "machine-learning.html", peso: "13k", ruta: "machine-learning", cat: ["proyectos", "datos"],
      titulo: "Machine Learning: riesgo de impago y analizador de modelos",
      resumen: "Pipeline MLOps en Python y scikit-learn que compara 5 modelos para predecir impago de créditos, y un analizador interactivo de regresión (grosor vs. fuerza de fractura).",
      claves: "machine learning ml aprendizaje automatico inteligencia artificial ia ai datos data science python scikit sklearn pandas modelos regresion clasificacion mlops credito impago reto analizador jupyter",
      enlaces: [["Riesgo de impago", "machine-learning.html#mlops"], ["Analizador (Reto 1)", "machine-learning.html#reto1"]]
    },
    {
      url: "simulacion.html", peso: "10k", ruta: "simulacion", cat: ["proyectos", "datos"],
      titulo: "Simulación de sistemas: generadores de números pseudoaleatorios",
      resumen: "Proyectos de Modelamiento y Simulación: métodos del Cuadrado Medio y Congruencial Lineal implementados en GDScript y usados para controlar un videojuego.",
      claves: "simulacion sistemas modelamiento modelado numeros aleatorios pseudoaleatorios rng generador congruencial lineal cuadrado medio montecarlo estadistica probabilidad",
      enlaces: [["Generadores", "simulacion.html#generadores"], ["Pruébalo", "simulacion.html#demo"]]
    },
    {
      url: "arquitectura.html", peso: "9k", ruta: "arquitectura", cat: ["proyectos"],
      titulo: "Arquitectura de software: hexagonal y patrones de diseño (TripBalance)",
      resumen: "Refactorización de TripBalance (Next.js + MongoDB) a arquitectura hexagonal con los patrones Builder, Adapter, Observer y Strategy. También capas en una API .NET.",
      claves: "arquitectura software hexagonal puertos adaptadores clean limpia patrones diseño builder adapter observer strategy refactorizacion refactor solid capas tripbalance nextjs",
      enlaces: [["Hexagonal", "arquitectura.html#hexagonal"], ["Patrones", "arquitectura.html#patrones"]]
    },
    {
      url: "desarrollo-web.html", peso: "10k", ruta: "desarrollo", cat: ["proyectos"],
      titulo: "Desarrollo web y móvil: Franchise Manager, QuickBite y automatización",
      resumen: "Aplicaciones full stack: API en ASP.NET Core 8 con React, app móvil en Ionic/Angular y automatización de trámites con las APIs de Google.",
      claves: "desarrollo web movil fullstack full stack frontend backend react vite angular ionic capacitor node javascript typescript c# .net asp api rest sql server docker google apis franchise quickbite descuentos automatizacion",
      enlaces: [["Franchise Manager", "desarrollo-web.html#franchise"], ["QuickBite", "desarrollo-web.html#quickbite"], ["Descuentos", "desarrollo-web.html#descuentos"]]
    },
    {
      url: "habilidades.html", peso: "6k", ruta: "habilidades", cat: ["perfil"],
      titulo: "Habilidades técnicas y tecnologías de David Carvajal",
      resumen: "Lenguajes, frameworks, bases de datos y herramientas con las que ha construido proyectos: C#, Python, JavaScript/TypeScript, Java, Unity, Godot, React, .NET, SQL.",
      claves: "habilidades skills tecnologias lenguajes stack herramientas c# python javascript typescript java html css sql mysql mongodb node unity godot react angular git docker",
      enlaces: []
    },
    {
      url: "contacto.html", peso: "4k", ruta: "contacto", cat: ["perfil"],
      titulo: "Contacto — Escríbele a David Carvajal",
      resumen: "Correo, GitHub y ubicación para oportunidades laborales, prácticas o proyectos.",
      claves: "contacto correo email mail escribir github linkedin practica practicas telefono ubicacion contratar",
      enlaces: []
    },
    {
      url: "https://github.com/ItzCavi", ruta: "github.com › ItzCavi", cat: ["proyectos"], externo: true,
      titulo: "ItzCavi (David Carvajal) · GitHub",
      resumen: "Repositorios: franchise-app, mlops_repo_DCV, arquitectura-refactorin, descuentos, QuickBite y más.",
      claves: "github repositorios codigo fuente repos itzcavi",
      enlaces: []
    }
  ]
};
