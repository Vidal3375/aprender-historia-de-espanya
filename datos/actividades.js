/* =====================================================================
   PORTADA: LISTA DE ACTIVIDADES
   ---------------------------------------------------------------------
   Este archivo contiene las actividades que aparecen en «index.html».
   Para añadir una nueva, copia un bloque { ... }, pégalo en el lugar en
   que quieras que salga y cambia los datos. Fíjate en las comas.

     titulo      nombre de la actividad.
     periodo     años que abarca.
     tipo        "Juego", "Repaso", "Test"...
     texto       una o dos frases sobre lo que hace el alumno.
     enlace      archivo de la actividad.
     imagen      ruta de la imagen. Usa una de licencia conocida.
     encuadre    (opcional) parte de la imagen que se ve: "50% 20%".
     obra        título, autor, fecha y lugar de la imagen.
   ===================================================================== */

window.ACTIVIDADES_PORTADA = [
  {
    titulo: "Vocabulario",
    periodo: "1808-1986",
    tipo: "Repaso",
    texto: "Los 253 términos del curso con tarjetas, test y un cuaderno para escribir su contexto.",
    enlace: "vocabulario.html",
    imagen: "img/vocabulario/genoves-el-abrazo.jpg",
    encuadre: "50% 12%",
    obra: { titulo: "El abrazo", datos: "Juan Genovés, 1976. Museo Reina Sofía" }
  },
  {
    titulo: "Eje cronológico",
    periodo: "1800-1898",
    tipo: "Juego",
    texto: "Coloca guerras, tratados, constituciones y pronunciamientos en su sitio. Tienes tres vidas.",
    enlace: "eje-cronologico.html",
    imagen: "img/eje/goya-tres-de-mayo.jpg",
    encuadre: "50% 60%",
    obra: { titulo: "El 3 de mayo en Madrid", datos: "Francisco de Goya, 1814. Museo del Prado" }
  }
];
