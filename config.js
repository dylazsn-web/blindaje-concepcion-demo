/* ==========================================================================
   CONFIG DEL TALLER: es lo único que se cambia por cliente.
   Todo lo que dice EJEMPLO o [completar] se reemplaza con los datos reales
   antes de mostrarle la página al dueño. Ver LEEME.md.
   ========================================================================== */
window.TALLER = {
  // true muestra la franja «Demo con datos de ejemplo» y las marcas [completar].
  // Ponlo en false cuando ya cargaste los datos reales del taller.
  modoEjemplo: false,

  nombre: 'Blindaje',             // la marca real es «Blindaje Concepción»; con el nombre completo desborda la cabecera en celular (375 px), por eso se parte en nombre + bajada
  bajada: 'Concepción',
  marca: 'Blindaje Concepción',   // nombre completo: saludo de WhatsApp, «Para:» del mensaje y pie
  ciudad: 'Concepción',
  direccion: 'Manuel Bulnes 641, Concepción',
  whatsapp: '56976977852',        // Maps, posts de IG y botón de WhatsApp del Linktree coinciden
  instagram: 'https://www.instagram.com/blindaje_concepcion/',
  google: 'https://www.google.com/maps/place/Blindaje+Concepci%C3%B3n/@-36.8204659,-73.0546602,17z/data=!3m1!4b1!4m6!3m5!1s0x9669b5c5c57d0cf3:0xf8a54dd58f41d919!8m2!3d-36.8204659!4d-73.0546602!16s%2Fg%2F11bbrjqw7x',

  // Título grande del inicio. Usa \n para cortar la línea donde quieras.
  titulo: 'Protección y\nseguridad\npara tu auto',
  subtitulo: 'Blindaje, láminas de seguridad y polarizado, más alarmas, GPS, luces y audio. Multimarca, en Concepción. Eliges el servicio, ves el precio desde y pides hora por WhatsApp.',

  // Color de acento de la marca del taller (puntos, aguja, detalles). Uno oscuro o saturado se ve mejor sobre el gris claro.
  colores: { acento: '#f9ed30' }, // amarillo del logo (#F9ED30 medido del avatar de IG)

  // Precios «desde» en CLP para un sedán. EJEMPLO: no son precios de ningún taller.
  // usaTamano: el tamaño del vehículo cambia el precio. usaPintura: el estado de la pintura cambia el precio.
  // destacado: aparece en el inicio y en el tacómetro. unidad: texto opcional después del precio.
  // PRECIOS DE REFERENCIA (de mercado, por confirmar con el taller). Blindaje Concepción NO publica precios de sus servicios.
  // Único precio real visto: reel de IG con estante de accesorios (inmovilizador $80.000 y $130.000, cámara de retroceso $45.000).
  servicios: [
    { id: 'blindaje',  nombre: 'Blindaje antiasalto en puertas', corto: 'Blindaje',   incluye: 'Protección con Kevlar en puertas',          para: 'Para que el auto resista un intento de robo.',      precio: 450000, usaTamano: true,  usaPintura: false, destacado: true },
    { id: 'seguridad', nombre: 'Lámina de seguridad',            corto: 'Seguridad',  incluye: 'Lámina de 8 micras con sello y certificado', para: 'Para que el vidrio no se desarme ante un golpe.',  precio: 120000, usaTamano: true,  usaPintura: false, destacado: true },
    { id: 'polarizado',nombre: 'Polarizado certificado',         corto: 'Polarizado', incluye: 'Láminas con sello de agua y certificado',   para: 'Para el calor, la privacidad y la revisión técnica.', precio: 70000, usaTamano: true,  usaPintura: false, destacado: true },
    { id: 'alarma',    nombre: 'Alarma, GPS e inmovilizador',    corto: 'Alarma y GPS', incluye: 'Instalación y configuración',             para: 'Para ubicar el auto y que no lo muevan.',           precio: 80000,  usaTamano: false, usaPintura: false, destacado: true },
    { id: 'parabrisas',nombre: 'Reparación de piquetes',         corto: 'Piquetes',   incluye: 'Reparación en el parabrisas',               para: 'Para no perder el parabrisas ni la revisión.',      precio: 30000,  usaTamano: false, usaPintura: false, destacado: false },
    { id: 'led',       nombre: 'Luces LED y pulido de focos',    corto: 'Luces LED',  incluye: 'Cambio a LED o pulido de focos opacos',     para: 'Para ver mejor de noche y con neblina.',            precio: 40000,  usaTamano: false, usaPintura: false, destacado: false },
    { id: 'audio',     nombre: 'Audio, multimedia y cámara',     corto: 'Audio y cámara', incluye: 'Pantalla, parlantes y cámara de retroceso', para: 'Para un auto más moderno y fácil de estacionar.', precio: 45000, usaTamano: false, usaPintura: false, destacado: false },
    { id: 'patente',   nombre: 'Grabado de patentes',            corto: 'Patentes',   incluye: 'Grabado en vidrios y espejos',              para: 'Para que el auto sea más difícil de vender robado.', precio: 25000, usaTamano: false, usaPintura: false, destacado: false },
  ],


  // El tamaño multiplica los servicios con usaTamano. EJEMPLO.
  tamanos: [
    { id: 'city',      nombre: 'City car',  mult: 0.9 },
    { id: 'sedan',     nombre: 'Sedán',     mult: 1 },
    { id: 'suv',       nombre: 'SUV',       mult: 1.2 },
    { id: 'camioneta', nombre: 'Camioneta', mult: 1.35 },
  ],

  // El estado de la pintura multiplica los servicios con usaPintura. EJEMPLO.
  pinturas: [],


  // Horario real del taller en hora de Chile. EJEMPLO. Día sin tramos = cerrado.
  // Cada tramo es ['HH:MM', 'HH:MM']. Se puede poner más de uno (ej. corte para almorzar).
  horario: {
    zona: 'America/Santiago',
    dias: {
      lun: [['09:00', '18:30']],
      mar: [['09:00', '18:30']],
      mie: [['09:00', '18:30']],
      jue: [['09:00', '18:30']],
      vie: [['09:00', '18:30']],
      sab: [['09:00', '14:00']],
      dom: [],
    },
    feriados: ['2026-12-25', '2027-01-01', '2027-04-02', '2027-04-03', '2027-05-01', '2027-05-21'],
  },

  // Cotizador: cuántos días se ofrecen y los bloques para elegir. EJEMPLO.
  agenda: {
    diasAMostrar: 6,
    bloques: [
      { id: 'manana', nombre: 'Mañana', rango: '9:00 a 13:30' },
      { id: 'tarde',  nombre: 'Tarde',  rango: '14:30 a 18:30' },
    ],
  },
  redondeo: 1000, // el total se redondea a miles

  // Fotos del Instagram del taller (rutas dentro de fotos/ o URLs). Lista vacía o rutas vacías muestran los espacios marcados.
  // Recomendado: 6 fotos de unos 960 px de ancho, JPG o WebP de menos de 200 KB cada una.
  // La galería las muestra en 4:5 (el formato de Instagram) sin estirarlas; al tocarlas se ven completas.
  // pos (opcional): qué parte de la foto queda a la vista si hay que recortarla, ej. pos: '50% 30%' (horizontal y vertical).
  fotos: [
    { src: 'fotos/kevlar-puerta.jpg',       texto: 'Blindaje con Kevlar en una Toyota Hilux' },
    { src: 'fotos/chery-led.jpg',           texto: 'SUV con luces antiniebla LED encendidas' },
    { src: 'fotos/raptor-taller.jpg',       texto: 'Ford Raptor en el taller', pos: '50% 60%' },
    { src: 'fotos/hyundai-polarizado.jpg',  texto: 'Hyundai con polarizado' },
    { src: 'fotos/multimedia.jpg',          texto: 'Pantalla multimedia instalada' },
    { src: 'fotos/fachada.jpg',             texto: 'El local en Manuel Bulnes 641', pos: '50% 35%' },
  ],


  // Reseñas REALES de Google del taller, copiadas tal cual. Nunca inventarlas.
  // estrellas (opcional): las que puso esa persona en Google, de 1 a 5. Vacío no muestra estrellas.
  // Mientras estén vacías se muestran como espacios por completar.
  resenas: {
    nota: '4,4',
    total: '98',
    lista: [
      { autor: 'Hans soto',                         texto: 'Buen trabajo y acorde al plazo indicado , trato cordial justo y preciso', cuando: 'hace 3 semanas' },
      { autor: 'Frank Villa',                       texto: '(16-agosto-2024) llevamos el auto para instalación de laminas de seguridad de 8 micras. Todas tienen su sello. Ademas entregan certificado para la revisión técnica. Personal muy amable y atentos. Los recomiendo. 5 ⭐️', cuando: 'hace 2 años' },
      { autor: 'PEDRO TALCAHUANO “EL MECÁNICO”',    texto: 'Actualización: hace más de un año que instalé el polarizado y con patente 5 me tocó revisión técnica,lo realice el viernes 26 y todo bien con esto ,ya que cumple la regla del tránsito además al estar con sello de agua y el certificado no tienen ningún problema..recomendado 100%', cuando: 'editado hace 4 años' },
    ],
  },
};
