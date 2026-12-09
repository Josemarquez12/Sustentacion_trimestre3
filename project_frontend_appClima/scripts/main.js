// ============================================================
// PUNTO DE ENTRADA
// Aquí se conectan los eventos con la lógica de la app.
// ============================================================

import {
  validateQuery,
  findCities,
  fetchCityWeather,
} from "./services/weatherService.js";

import {
  getHistory,
  removeFromHistory,
  getUnit,
  setUnit,
} from "./services/storageService.js";

import {
  renderResults,
  hideResults,
  renderWeather,
  hideWeather,
  renderHistory,
} from "./ui/render.js";

import {
  showMessage,
  clearMessage,
  setLoading,
} from "./ui/states.js";

/* ---------- ESTADO DE LA APP ---------- */

let currentUnit = getUnit(); // "celsius" o "fahrenheit"
let currentCity = null;      // última ciudad consultada (para recargar al cambiar unidad)

/* ---------- INICIALIZACIÓN ---------- */

// Vuelve a pintar el historial
function refreshHistory() {
  renderHistory(getHistory(), handleHistorySelect, handleHistoryDelete);
}

// Marca visualmente el botón de unidad activo
function initUnitUI() {
  const cBtn = document.getElementById("unit-c");
  const fBtn = document.getElementById("unit-f");
  cBtn.classList.toggle("active", currentUnit === "celsius");
  fBtn.classList.toggle("active", currentUnit === "fahrenheit");
}

/* ---------- MANEJADORES DE EVENTOS ---------- */

// Se ejecuta al enviar el formulario de búsqueda
async function handleSearch(event) {
  event.preventDefault();
  clearMessage();
  hideResults();
  hideWeather();

  const input = document.getElementById("city-input");
  const error = validateQuery(input.value);
  if (error) {
    showMessage(error);
    return;
  }

  try {
    setLoading(true);
    const cities = await findCities(input.value);

    // Si no hay resultados, avisamos
    if (!cities.length) {
      showMessage("No se encontró ninguna ciudad con ese nombre.");
      return;
    }

    // Si hay una sola coincidencia, consultamos directo
    if (cities.length === 1) {
      await handleSelectCity(cities[0]);
    } else {
      // Si hay varias, mostramos la lista para elegir
      renderResults(cities, handleSelectCity);
    }
  } catch (err) {
    showMessage("No fue posible obtener la información. Intenta de nuevo.");
    console.error(err);
  } finally {
    setLoading(false);
  }
}

// Consulta el clima de la ciudad elegida y lo pinta
async function handleSelectCity(city) {
  hideResults();
  clearMessage();

  try {
    setLoading(true);
    const data = await fetchCityWeather(city, currentUnit);
    currentCity = city; // recordamos la ciudad actual
    renderWeather(data, currentUnit);
    refreshHistory();
  } catch (err) {
    showMessage("No fue posible obtener el clima. Intenta de nuevo.");
    console.error(err);
  } finally {
    setLoading(false);
  }
}

// Al hacer clic en una ciudad del historial
async function handleHistorySelect(city) {
  await handleSelectCity(city);
}

// Al eliminar una ciudad del historial
function handleHistoryDelete(cityId) {
  removeFromHistory(cityId);
  refreshHistory();
}

// Al cambiar entre °C y °F
function handleUnitChange(newUnit) {
  if (newUnit === currentUnit) return;
  currentUnit = newUnit;
  setUnit(newUnit);
  initUnitUI();

  // Si hay una tarjeta visible, recargamos con la nueva unidad
  const card = document.getElementById("weather-card");
  const isVisible = !card.classList.contains("hidden");
  if (isVisible && currentCity) {
    handleSelectCity(currentCity);
  }
}

/* ---------- CONEXIÓN DE EVENTOS ---------- */

document
  .getElementById("search-form")
  .addEventListener("submit", handleSearch);

document
  .getElementById("unit-c")
  .addEventListener("click", () => handleUnitChange("celsius"));

document
  .getElementById("unit-f")
  .addEventListener("click", () => handleUnitChange("fahrenheit"));

/* ---------- ARRANQUE ---------- */

initUnitUI();
refreshHistory();