// ============================================================
// MANEJO DE localStorage (historial y unidad de temperatura)
// Todas las lecturas/escrituras son "seguras": si los datos
// están dañados, no rompemos la app.
// ============================================================

import { CONFIG } from "../config.js";

const { HISTORY, UNIT } = CONFIG.STORAGE_KEYS;

// Lee una clave y la convierte de JSON a objeto.
// Si falla o no existe, devuelve "fallback".
function safeGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    // Si los datos están dañados, los borramos
    localStorage.removeItem(key);
    return fallback;
  }
}

// Guarda un valor como JSON.
function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Si el almacenamiento está lleno o bloqueado, ignoramos
  }
}

/* ---------- HISTORIAL ---------- */

// Devuelve el historial (siempre un array)
export function getHistory() {
  const list = safeGet(HISTORY, []);
  return Array.isArray(list) ? list : [];
}

// Añade una ciudad al inicio del historial sin duplicados.
// Si ya existía, se mueve al primer lugar.
export function addToHistory(city) {
  const list = getHistory().filter((c) => c.id !== city.id);
  list.unshift(city);
  const limited = list.slice(0, CONFIG.HISTORY_LIMIT);
  safeSet(HISTORY, limited);
  return limited;
}

// Elimina una ciudad del historial por su id
export function removeFromHistory(cityId) {
  const list = getHistory().filter((c) => c.id !== cityId);
  safeSet(HISTORY, list);
  return list;
}

/* ---------- UNIDAD DE TEMPERATURA ---------- */

// Devuelve la unidad guardada ("celsius" o "fahrenheit")
export function getUnit() {
  const unit = safeGet(UNIT, CONFIG.DEFAULT_UNIT);
  return unit === "fahrenheit" ? "fahrenheit" : "celsius";
}

// Guarda la unidad elegida por el usuario
export function setUnit(unit) {
  safeSet(UNIT, unit);
}