/* Contenido del buscador. Edita aquí para añadir páginas o cambiar enlaces. */
window.CAVI = {
  persona: {
    nombre: "David Carvajal",
    titulo: "Ingeniero de Sistemas en formación · Desarrollador de software",
    ciudad: "Medellín, Colombia",
    email: "David.carvajalvil@gmail.com",
    github: "https://github.com/ItzCavi",
    usuario: "ItzCavi"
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

  categorias: [
    { id: "todo", nombre: "Todo" },
    { id: "perfil", nombre: "Perfil" },
    { id: "proyectos", nombre: "Proyectos" },
    { id: "juegos", nombre: "Videojuegos" },
    { id: "datos", nombre: "Datos y ML" },
    { id: "descargas", nombre: "Descargas" }
  ],

  paginas: [
    {
      url: "sobre-mi.html", ruta: "sobre-mi", icono: "👤", cat: ["perfil"],
      titulo: "David Carvajal — Ingeniero de Sistemas en formación | Sobre mí",
      resumen: "Estudiante de últimos semestres de Ingeniería de Sistemas en la Universidad Católica Luis Amigó (Medellín). Desarrollo web, móvil, videojuegos y machine learning.",
      claves: "david carvajal sobre mi quien informacion personal perfil biografia estudiante ingenieria sistemas medellin colombia luis amigo david itzcavi",
      enlaces: [["Perfil", "sobre-mi.html#perfil"], ["Educación", "sobre-mi.html#educacion"], ["Idiomas", "sobre-mi.html#idiomas"]]
    },
    {
      url: "hoja-de-vida.html", ruta: "hoja-de-vida", icono: "📄", cat: ["perfil", "descargas"],
      titulo: "Hoja de vida de David Carvajal (PDF) — Descargar CV",
      resumen: "Descarga la hoja de vida actualizada en PDF o léela en línea: perfil, proyectos destacados, tecnologías, educación e idiomas.",
      claves: "hoja de vida cv curriculum resume pdf descargar contratar empleo trabajo practica practicas",
      enlaces: [["Descargar PDF", "assets/docs/Hoja_de_vida_David_Carvajal.pdf"], ["Ver en línea", "hoja-de-vida.html#visor"]]
    },
    {
      url: "videojuegos.html", ruta: "videojuegos", icono: "🎮", cat: ["proyectos", "juegos", "descargas"],
      titulo: "Videojuegos: SoccerRandom (Godot) y Bit a Bit (Unity, Android)",
      resumen: "Juegos creados por David: SoccerRandom, un arcade de porteros en Godot 4 para Windows, y Bit a Bit, un juego en Unity para Android. Descargas incluidas.",
      claves: "videojuegos juegos game games godot unity c# gdscript android apk exe windows soccer random futbol portero bit a bit descargar jugar",
      enlaces: [["SoccerRandom", "videojuegos.html#soccerrandom"], ["Bit a Bit", "videojuegos.html#bitabit"], ["Descargas", "videojuegos.html#descargas"]]
    },
    {
      url: "machine-learning.html", ruta: "machine-learning", icono: "🧠", cat: ["proyectos", "datos"],
      titulo: "Machine Learning: riesgo de impago y analizador de modelos",
      resumen: "Pipeline MLOps en Python y scikit-learn que compara 5 modelos para predecir impago de créditos, y un analizador interactivo de regresión (grosor vs. fuerza de fractura).",
      claves: "machine learning ml aprendizaje automatico inteligencia artificial ia ai datos data science python scikit sklearn pandas modelos regresion clasificacion mlops credito impago reto analizador jupyter",
      enlaces: [["Riesgo de impago", "machine-learning.html#mlops"], ["Analizador (Reto 1)", "machine-learning.html#reto1"]]
    },
    {
      url: "simulacion.html", ruta: "simulacion", icono: "🎲", cat: ["proyectos", "datos"],
      titulo: "Simulación de sistemas: generadores de números pseudoaleatorios",
      resumen: "Proyectos de Modelamiento y Simulación: métodos del Cuadrado Medio y Congruencial Lineal implementados en GDScript y usados para controlar un videojuego.",
      claves: "simulacion sistemas modelamiento modelado numeros aleatorios pseudoaleatorios rng generador congruencial lineal cuadrado medio montecarlo estadistica probabilidad",
      enlaces: [["Generadores", "simulacion.html#generadores"], ["Pruébalo", "simulacion.html#demo"]]
    },
    {
      url: "arquitectura.html", ruta: "arquitectura", icono: "🏛️", cat: ["proyectos"],
      titulo: "Arquitectura de software: hexagonal y patrones de diseño (TripBalance)",
      resumen: "Refactorización de TripBalance (Next.js + MongoDB) a arquitectura hexagonal con los patrones Builder, Adapter, Observer y Strategy. También capas en una API .NET.",
      claves: "arquitectura software hexagonal puertos adaptadores clean limpia patrones diseño builder adapter observer strategy refactorizacion refactor solid capas tripbalance nextjs",
      enlaces: [["Hexagonal", "arquitectura.html#hexagonal"], ["Patrones", "arquitectura.html#patrones"]]
    },
    {
      url: "desarrollo-web.html", ruta: "desarrollo", icono: "💻", cat: ["proyectos"],
      titulo: "Desarrollo web y móvil: Franchise Manager, QuickBite y automatización",
      resumen: "Aplicaciones full stack: API en ASP.NET Core 8 con React, app móvil en Ionic/Angular y automatización de trámites con las APIs de Google.",
      claves: "desarrollo web movil fullstack full stack frontend backend react vite angular ionic capacitor node javascript typescript c# .net asp api rest sql server docker google apis franchise quickbite descuentos automatizacion",
      enlaces: [["Franchise Manager", "desarrollo-web.html#franchise"], ["QuickBite", "desarrollo-web.html#quickbite"], ["Descuentos", "desarrollo-web.html#descuentos"]]
    },
    {
      url: "habilidades.html", ruta: "habilidades", icono: "🛠️", cat: ["perfil"],
      titulo: "Habilidades técnicas y tecnologías de David Carvajal",
      resumen: "Lenguajes, frameworks, bases de datos y herramientas con las que ha construido proyectos: C#, Python, JavaScript/TypeScript, Java, Unity, Godot, React, .NET, SQL.",
      claves: "habilidades skills tecnologias lenguajes stack herramientas c# python javascript typescript java html css sql mysql mongodb node unity godot react angular git docker",
      enlaces: []
    },
    {
      url: "contacto.html", ruta: "contacto", icono: "✉️", cat: ["perfil"],
      titulo: "Contacto — Escríbele a David Carvajal",
      resumen: "Correo, GitHub y ubicación para oportunidades laborales, prácticas o proyectos.",
      claves: "contacto correo email mail escribir github linkedin telefono ubicacion contratar",
      enlaces: []
    },
    {
      url: "https://github.com/ItzCavi", ruta: "github.com › ItzCavi", icono: "🐙", cat: ["proyectos"], externo: true,
      titulo: "ItzCavi (David Carvajal) · GitHub",
      resumen: "Repositorios: franchise-app, mlops_repo_DCV, arquitectura-refactorin, descuentos, QuickBite y más.",
      claves: "github repositorios codigo fuente repos itzcavi",
      enlaces: []
    }
  ]
};
