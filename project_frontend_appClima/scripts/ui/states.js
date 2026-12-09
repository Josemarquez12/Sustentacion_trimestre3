// ============================================================
// ESTADOS VISUALES: mensajes de error y carga
// ============================================================

const messageBox = document.getElementById("message-box");
const loadingBox = document.getElementById("loading-box");
const searchBtn = document.getElementById("search-btn");

// Muestra un mensaje de error o aviso
export function showMessage(text) {
  messageBox.textContent = text;
  messageBox.classList.remove("hidden");
}

// Oculta el mensaje
export function clearMessage() {
  messageBox.classList.add("hidden");
  messageBox.textContent = "";
}

// Activa o desactiva el estado de "cargando"
// También deshabilita el botón mientras se consulta
export function setLoading(isLoading) {
  loadingBox.classList.toggle("hidden", !isLoading);
  searchBtn.disabled = isLoading;
  searchBtn.textContent = isLoading ? "Buscando..." : "Buscar";
}