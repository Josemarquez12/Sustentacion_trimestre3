// ============================================================
// LÓGICA DE NEGOCIO DEL CLIMA
// Aquí se validan datos, se normalizan resultados y se
// construye el resumen del RETO 26.
// ============================================================

import { searchCities, getWeather } from "../api/weatherApi.js";
import { addToHistory } from "./storageService.js";

// Valida el texto del buscador.
// Devuelve un mensaje de error o null si está bien.
export function validateQuery(query) {
  const trimmed = query.trim();
  if (trimmed.length === 0) return "Escribe una ciudad para buscar.";
  if (trimmed.length < 2) return "Escribe al menos 2 caracteres.";
  return null;
}

// Busca ciudades y deja solo los datos que usaremos.
export async function findCities(query) {
  const results = await searchCities(query.trim());
  if (!Array.isArray(results)) return [];

  return results.map((r) => ({
    id: r.id,
    name: r.name,
    admin1: r.admin1 ?? "",   // departamento o región
    country: r.country ?? "",
    latitude: r.latitude,
    longitude: r.longitude,
  }));
}

// Consulta el clima de una ciudad, la guarda en el historial
// y calcula el resumen de mañana vs hoy (RETO 26).
export async function fetchCityWeather(city, unit) {
  const { current, daily } = await getWeather(
    city.latitude,
    city.longitude,
    unit
  );

  // Solo guardamos en historial si el clima llegó bien
  addToHistory(city);

  return {
    city,
    current,
    daily,
    tomorrowSummary: buildTomorrowSummary(daily, unit),
  };
}

// RETO 26: compara la máxima de mañana con la de hoy.
// daily.temperature_2m_max = [maxHoy, maxMañana]
function buildTomorrowSummary(daily, unit) {
  if (!daily || !Array.isArray(daily.temperature_2m_max)) return null;
  if (daily.temperature_2m_max.length < 2) return null;

  const todayMax = daily.temperature_2m_max[0];
  const tomorrowMax = daily.temperature_2m_max[1];
  if (todayMax == null || tomorrowMax == null) return null;

  // Redondeamos a 1 decimal para que se vea limpio
  const diff = Math.round((tomorrowMax - todayMax) * 10) / 10;
  const symbol = unit === "fahrenheit" ? "°F" : "°C";

  if (diff === 0) {
    return `Mañana la máxima será igual que hoy (${tomorrowMax} ${symbol}).`;
  }

  const verbo = diff > 0 ? "mayor" : "menor";
  return `Mañana la máxima será ${Math.abs(diff)} ${symbol} ${verbo} que hoy (${tomorrowMax} ${symbol}).`;
}