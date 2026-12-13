// ===== EDITA AQUÍ: todo el contenido del panel =====
const ENLACES = [
  { icono: "📋", titulo: "Notion de tareas", texto: "Pega aquí el enlace de vuestro Notion", url: "#" },
  { icono: "📁", titulo: "Drive", texto: "Documentos y archivos compartidos", url: "#" },
  { icono: "💬", titulo: "Canal oficial", texto: "WhatsApp o Discord del equipo", url: "#" },
  { icono: "📸", titulo: "Instagram", texto: "@sparks__lab", url: "https://www.instagram.com/sparks__lab/" }
];

// foto: nombre del archivo dentro de la carpeta fotos/
// audio (opcional): archivo dentro de la carpeta audios/ que suena al tocar la foto
// zoom (opcional): acerca la foto para recortar bordes transparentes. 1 = normal, 1.4 = más cerca
const DIRECCION = [
  { nombre: "Geraldine Dávila", rol: "Dirección General", foto: "fotos/geraldine.jpg", zoom: 1.4, audio: "audios/geraldine.mp3" },
  { nombre: "Melissa García",   rol: "Dirección General", foto: "fotos/melissa.jpg" },
  { nombre: "Sharely Mallma",   rol: "Dirección General", foto: "fotos/sharely.jpg" }
];

// estado: "Activo" | "En pausa" | "Nuevo" | "Por confirmar"
const INTEGRANTES = [
  { nombre: "Melissa Malca",      rol: "Legal y Compliance",          estado: "Activo", foto: "fotos/melissa-malca.jpg" },
  { nombre: "Gael Rodríguez",     rol: "Oportunidades",               estado: "Activo", foto: "fotos/gael.jpg" },
  { nombre: "Anel Garcia",        rol: "Relaciones Institucionales",  estado: "Activo", foto: "fotos/anel.jpg" },
  { nombre: "Trahisy Ordoñez",    rol: "Comunicación (social media)", estado: "Activo", foto: "fotos/trahisy.jpg" },
  { nombre: "Christopher Ortega", rol: "Flotante",                      estado: "Activo", foto: "fotos/christopher.jpg" },
  { nombre: "Stephano Obando",    rol: "Redacción STEAM + B",         estado: "Activo", foto: "fotos/stephano.jpg" }
];

// estado: "Pendiente" | "En curso" | "Listo"
const TAREAS = [
  { tarea: "Definir calendario del mes", proyecto: "Planificación", responsable: "Geraldine Dávila", fecha: "15 dic", estado: "En curso" },
  { tarea: "Actualizar redes sociales",  proyecto: "Comunicación",  responsable: "Melissa García",   fecha: "18 dic", estado: "Pendiente" },
  { tarea: "Reporte de finanzas",        proyecto: "Administración", responsable: "Sharely Mallma",  fecha: "20 dic", estado: "Listo" }
];

const REUNIONES = [
  { titulo: "Reunión general",     cuando: "Cada lunes · 7:00 p. m.",   donde: "Google Meet" },
  { titulo: "Reunión de Dirección", cuando: "Cada viernes · 6:00 p. m.", donde: "Presencial o Meet" }
];
