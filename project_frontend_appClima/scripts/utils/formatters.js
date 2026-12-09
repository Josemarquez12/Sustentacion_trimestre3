// ============================================================
// FUNCIONES PARA DAR FORMATO A LOS DATOS
// ============================================================

// Muestra la temperatura con su símbolo (°C o °F)
export function formatTemperature(value, unit) {
  if (value == null) return "—";
  const symbol = unit === "fahrenheit" ? "°F" : "°C";
  return `${Math.round(value * 10) / 10} ${symbol}`;
}

// Muestra la velocidad del viento en km/h
export function formatWind(value) {
  if (value == null) return "—";
  return `${Math.round(value * 10) / 10} km/h`;
}

// Convierte "2025-01-01T14:00" en "14:00".
// La API ya entrega la hora local de la ciudad (timezone=auto),
// así que solo extraemos la parte de la hora.
export function formatLocalTime(isoString) {
  if (!isoString) return "—";
  const match = isoString.match(/T(\d{2}:\d{2})/);
  return match ? match[1] : isoString;
}