// Catálogo inicial de ejemplo que se carga la primera vez si no hay datos en localStorage.
export const JUEGOS_INICIALES = [
  {
    id: 1,
    titulo: 'Hollow Knight',
    plataforma: 'PC',
    genero: 'Metroidvania',
    valoracion: 9.5,
    analisis:
      'Mapa interconectado brillante, combate exigente pero justo y una dirección artística melancólica inolvidable en Hallownest.',
    favorito: true,
    anio: 2017,
  },
  {
    id: 2,
    titulo: 'The Legend of Zelda: Tears of the Kingdom',
    plataforma: 'Nintendo Switch',
    genero: 'Aventura / Mundo abierto',
    valoracion: 9.7,
    analisis:
      'La libertad creativa de la Ultramano convierte cada santuario y exploración por Hyrule en un laboratorio de físicas único.',
    favorito: true,
    anio: 2023,
  },
  {
    id: 3,
    titulo: 'Elden Ring',
    plataforma: 'PlayStation 5',
    genero: 'Action RPG',
    valoracion: 9.6,
    analisis:
      'Las Tierras Intermedias llevan la fórmula Soulslike a un mundo abierto lleno de secretos, jefes memorables y builds variadas.',
    favorito: false,
    anio: 2022,
  },
  {
    id: 4,
    titulo: 'Hades',
    plataforma: 'Xbox Series',
    genero: 'Roguelike',
    valoracion: 9.2,
    analisis:
      'Cada intento fallido avanza la historia y desbloquea diálogos geniales mientras combinas bendiciones olímpicas a toda velocidad.',
    favorito: false,
    anio: 2020,
  },
]

// Lista maestra de plataformas usada tanto en el filtro del buscador como en el selector del formulario.
export const PLATAFORMAS = [
  'Todas',
  'PC',
  'PlayStation 5',
  'Nintendo Switch',
  'Xbox Series',
]
