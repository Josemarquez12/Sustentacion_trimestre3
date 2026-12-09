// ============================================================
// RENDERIZADO EN PANTALLA (DOM)
// Aquí solo se pinta lo que ya está calculado.
// ============================================================

import { getWeatherDescription } from "../utils/weatherCodes.js";
import {
  formatTemperature,
  formatWind,
  formatLocalTime,
} from "../utils/formatters.js";

/* ---------- LISTA DE RESULTADOS DE BÚSQUEDA ---------- */

// Muestra la lista de ciudades cuando hay varias coincidencias.
// "onSelect" es la función que se ejecuta al hacer clic.
export function renderResults(results, onSelect) {
  const section = document.getElementById("results-section");
  const list = document.getElementById("results-list");
  list.innerHTML = "";

  if (!results.length) {
    section.classList.add("hidden");
    return;
  }

  results.forEach((city) => {
    const li = document.createElement("li");

    // Mostramos nombre + región + país
    const detail = [city.admin1, city.country].filter(Boolean).join(", ");
    li.innerHTML = `
      <div class="result-name">${city.name}</div>
      <div class="result-detail">${detail}</div>
    `;

    li.addEventListener("click", () => onSelect(city));
    list.appendChild(li);
  });

  section.classList.remove("hidden");
}

export function hideResults() {
  document.getElementById("results-section").classList.add("hidden");
}

/* ---------- TARJETA DEL CLIMA ---------- */

// Pinta la tarjeta principal con los datos del clima
export function renderWeather(data, unit) {
  const { city, current, tomorrowSummary } = data;

  const card = document.getElementById("weather-card");
  const nameEl = document.getElementById("city-name");
  const regionEl = document.getElementById("city-region");
  const tempEl = document.getElementById("temperature");
  const descEl = document.getElementById("weather-desc");
  const windEl = document.getElementById("wind");
  const timeEl = document.getElementById("measure-time");

  const region = [city.admin1, city.country].filter(Boolean).join(", ");
  nameEl.textContent = city.name;
  regionEl.textContent = region || "—";

  tempEl.textContent = formatTemperature(current.temperature_2m, unit);
  descEl.textContent = getWeatherDescription(current.weather_code);
  windEl.textContent = formatWind(current.wind_speed_10m);
  timeEl.textContent = formatLocalTime(current.time);

  // RETO 26: resumen de mañana vs hoy
  const summaryBox = document.getElementById("tomorrow-summary");
  const summaryText = document.getElementById("tomorrow-text");

  if (tomorrowSummary) {
    summaryText.textContent = tomorrowSummary;
  } else {
    summaryText.textContent = "No hay datos suficientes para comparar mañana.";
  }
  summaryBox.classList.remove("hidden");

  card.classList.remove("hidden");
}

export function hideWeather() {
  document.getElementById("weather-card").classList.add("hidden");
}

/* ---------- HISTORIAL ---------- */

// Pinta la lista del historial con botón de eliminar.
// "onSelect" recibe la ciudad al hacer clic.
// "onDelete" recibe el id al pulsar "Eliminar".
export function renderHistory(history, onSelect, onDelete) {
  const list = document.getElementById("history-list");
  const empty = document.getElementById("history-empty");
  list.innerHTML = "";

  if (!history.length) {
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  history.forEach((city) => {
    const li = document.createElement("li");

    // Botón para volver a consultar la ciudad
    const cityBtn = document.createElement("button");
    cityBtn.className = "history-city";
    cityBtn.type = "button";
    const detail = [city.admin1, city.country].filter(Boolean).join(", ");
    cityBtn.textContent = `${city.name}, ${detail}`;
    cityBtn.addEventListener("click", () => onSelect(city));

    // Botón para eliminar del historial
    const delBtn = document.createElement("button");
    delBtn.className = "history-delete";
    delBtn.type = "button";
    delBtn.textContent = "Eliminar";
    delBtn.addEventListener("click", () => onDelete(city.id));

    li.appendChild(cityBtn);
    li.appendChild(delBtn);
    list.appendChild(li);
  });
}