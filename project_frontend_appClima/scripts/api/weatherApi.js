// ============================================================
// PETICIONES A LA API DE OPEN-METEO
// Aquí solo se habla con la API; no se toca el DOM.
// ============================================================

import { CONFIG } from "../config.js";

// Busca ciudades por nombre.
export async function searchCities(query) {
  const url = new URL(CONFIG.GEOCODING_URL);
  url.searchParams.set("name", query);
  url.searchParams.set("count", "10");    // hasta 10 resultados
  url.searchParams.set("language", "es"); // nombres en español
  url.searchParams.set("format", "json");

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`Error de geocodificación: ${response.status}`);
  }

  const data = await response.json();
  return Array.isArray(data.results) ? data.results : [];
}

// Obtiene el clima actual y las máximas diarias.
export async function getWeather(latitude, longitude, unit = "celsius") {
  // Normalizamos la unidad
  const unidadLimpia = String(unit).trim().toLowerCase() === "fahrenheit"
    ? "fahrenheit"
    : "celsius";

  const url = new URL(CONFIG.WEATHER_URL);
  
  url.searchParams.set("latitude", latitude);
  url.searchParams.set("longitude", longitude);
  url.searchParams.set("forecast_days", CONFIG.FORECAST_DAYS);
  url.searchParams.set("timezone", CONFIG.TIMEZONE);
  url.searchParams.set("temperature_unit", unidadLimpia);

  // Usamos .append() para agregar las variables del clima.
  // Al usar append repetidamente, URLSearchParams las une automáticamente con comas
  // y evita que se codifiquen como %2C, antes me causaba error 400.
  CONFIG.CURRENT_FIELDS.forEach(field => {
    url.searchParams.append("current", field);
  });

  CONFIG.DAILY_FIELDS.forEach(field => {
    url.searchParams.append("daily", field);
  });

  console.log("URL de clima:", url.toString());

  const response = await fetch(url.toString());

  if (!response.ok) {
    let detalle = "";
    try {
      const errorData = await response.json();
      detalle = errorData.reason ? ` - ${errorData.reason}` : "";
    } catch {}
    throw new Error(`Error de clima: ${response.status}${detalle}`);
  }

  const data = await response.json();

  if (!data.current || !data.daily) {
    throw new Error("Respuesta de clima incompleta");
  }

  return { current: data.current, daily: data.daily };
}