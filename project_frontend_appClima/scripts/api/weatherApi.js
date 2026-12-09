// ============================================================
// PETICIONES A LA API DE OPEN-METEO
// ============================================================

import { CONFIG } from "../config.js";

// Busca ciudades por nombre.
export async function searchCities(query) {
  const url = new URL(CONFIG.GEOCODING_URL);
  url.searchParams.set("name", query);
  url.searchParams.set("count", "10");
  url.searchParams.set("language", "es");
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

  // Construimos la URL manualmente.
  // Escribimos las variables directamente para evitar errores.
  const url = 
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${latitude}` +
    `&longitude=${longitude}` +
    `&current=temperature_2m,wind_speed_10m,weather_code` +
    `&daily=temperature_2m_max` +
    `&forecast_days=2` +
    `&timezone=auto` +
    `&temperature_unit=${unidadLimpia}`;

  console.log("URL de clima:", url);

  const response = await fetch(url);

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