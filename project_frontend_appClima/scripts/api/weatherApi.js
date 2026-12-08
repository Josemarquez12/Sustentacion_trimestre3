// ============================================================
// PETICIONES A LA API DE OPEN-METEO
// Aquí solo se habla con la API; no se toca el DOM.....:)
// ============================================================

import { CONFIG } from "../config.js";

// Busca ciudades por nombre.
// Devuelve una lista de resultados con nombre, región, país y coordenadas.
export async function searchCities(query) {
  const url = new URL(CONFIG.GEOCODING_URL);
  url.searchParams.set("name", query);
  url.searchParams.set("count", "10");    // hasta 10 resultados
  url.searchParams.set("language", "es"); // nombres en español
  url.searchParams.set("format", "json");

  const response = await fetch(url.toString());

  // fetch NO lanza error en respuestas 404/500, hay que revisar response.ok
  if (!response.ok) {
    throw new Error(`Error de geocodificación: ${response.status}`);
  }

  const data = await response.json();

  // Si la API no devuelve resultados, retornamos un array vacío
  return Array.isArray(data.results) ? data.results : [];
}

// Obtiene el clima actual y las máximas diarias de unas coordenadas.
// "unit" puede ser "celsius" o "fahrenheit".
export async function getWeather(latitude, longitude, unit = "celsius") {
  const url = new URL(CONFIG.WEATHER_URL);
  url.searchParams.set("latitude", latitude);
  url.searchParams.set("longitude", longitude);
  url.searchParams.set("current", CONFIG.CURRENT_FIELDS.join(","));
  url.searchParams.set("daily", CONFIG.DAILY_FIELDS.join(","));
  url.searchParams.set("forecast_days", String(CONFIG.FORECAST_DAYS));
  url.searchParams.set("timezone", CONFIG.TIMEZONE);
  url.searchParams.set("temperature_unit", unit);

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`Error de clima: ${response.status}`);
  }

  const data = await response.json();

  // Verificamos que la respuesta traiga los datos que esperamos
  if (!data.current || !data.daily) {
    throw new Error("Respuesta de clima incompleta");
  }

  return { current: data.current, daily: data.daily };
}