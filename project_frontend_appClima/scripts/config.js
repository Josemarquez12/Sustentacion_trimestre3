// ============================================================
// CONFIGURACIÓN CENTRAL DE LA APP
// Aquí están todas las URLs y constantes para no repetirlas.
// ============================================================

export const CONFIG = {
  // URL para buscar ciudades por nombre (geocodificación)
  GEOCODING_URL: "https://geocoding-api.open-meteo.com/v1/search",

  // URL para consultar el clima (pronóstico)
  WEATHER_URL: "https://api.open-meteo.com/v1/forecast",

  // Datos del clima actual que queremos pedir a la API
  CURRENT_FIELDS: [
    "temperature_2m",   // temperatura
    "wind_speed_10m",   // velocidad del viento
    "weather_code",     // código del estado del clima
    "time",             // hora de la medición
  ],

  // Datos diarios que necesitamos para el RETO 26
  // (temperatura máxima de hoy y de mañana)
  DAILY_FIELDS: ["temperature_2m_max"],

  // Pedimos 2 días de pronóstico: hoy y mañana
  FORECAST_DAYS: 2,

  // "auto" hace que la API devuelva la hora LOCAL de la ciudad
  TIMEZONE: "auto",

  // Unidad de temperatura por defecto
  DEFAULT_UNIT: "celsius",

  // Nombres de las claves que usamos en localStorage
  STORAGE_KEYS: {
    HISTORY: "weather_history",
    UNIT: "weather_unit",
  },

  // Máximo de ciudades en el historial
  HISTORY_LIMIT: 5,
};