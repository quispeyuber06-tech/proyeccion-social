/* =========================================================
   CONFIGURACIÓN DEL SITIO — edite solo este archivo
   ========================================================= */
window.SITIO = {
  /* WhatsApp: 51 (Perú) + número, sin espacios. Número PROVISIONAL del responsable del proyecto. */
  WHATSAPP_NUMERO: "51935639179",
  WHATSAPP_VISIBLE: "935 639 179",
  MENSAJE_GENERAL: "Hola, quisiera información sobre la I.E. N.° 30005 «San Francisco de Asís» de Palián.",

  DIRECCION: "Calle San Martín 161, Palián, Huancayo, Junín",
  /* Coordenadas del local (según directorios del padrón MINEDU). Verifíquelas en el lugar. */
  LAT: -12.0338,
  LNG: -75.1909,

  /* Foto del director: guarde el archivo en img/fotos/ y escriba aquí su ruta, por ejemplo "img/fotos/director.jpg". */
  FOTO_DIRECTOR: "",

  /* Horario de atención al público (hora de Perú). Días: 1 = lunes … 5 = viernes. Referencial. */
  HORARIO: { dias: [1, 2, 3, 4, 5], abre: "08:00", cierra: "13:00" },

  /* Calendario escolar (fechas referenciales; actualícelas cuando el MINEDU y la UGEL publiquen las oficiales). */
  EVENTOS: [
    { fecha: "2026-12-15", fin: "2027-02-26", titulo: "Proceso de matrícula 2027", detalle: "Vacantes para Inicial y Primaria. Consulte por WhatsApp.", tipo: "matricula" },
    { fecha: "2027-03-15", titulo: "Inicio del año escolar 2027", detalle: "Bienvenida a estudiantes y familias.", tipo: "clases" },
    { fecha: "2027-05-07", titulo: "Celebración por el Día de la Madre", detalle: "Actuación de estudiantes de Inicial y Primaria.", tipo: "actividad" },
    { fecha: "2027-06-18", titulo: "Celebración por el Día del Padre", detalle: "Actividad de integración familiar.", tipo: "actividad" },
    { fecha: "2027-07-06", titulo: "Día del Maestro", detalle: "Homenaje a nuestros docentes.", tipo: "actividad" },
    { fecha: "2027-07-23", titulo: "Actividades por Fiestas Patrias", detalle: "Desfile y actuación cívica.", tipo: "civica" },
    { fecha: "2027-07-26", fin: "2027-08-06", titulo: "Vacaciones de medio año", detalle: "Descanso para estudiantes.", tipo: "vacaciones" },
    { fecha: "2027-10-04", titulo: "Fiesta de San Francisco de Asís", detalle: "Día de nuestro santo patrono.", tipo: "patron" },
    { fecha: "2027-12-17", titulo: "Clausura del año escolar 2027", detalle: "Entrega de libretas y ceremonia de clausura.", tipo: "clases" }
  ]
};
