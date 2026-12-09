# Dashboard de Clima

Aplicación web frontend que permite consultar el clima actual de cualquier ciudad del mundo utilizando la API pública de [Open-Meteo](https://open-meteo.com/). No requiere autenticación ni claves API.

Este proyecto fue desarrollado como parte de la formación en análisis y desarrollo de software, aplicando JavaScript moderno, módulos ES, almacenamiento local y diseño responsive.

## Características principales

- Búsqueda de ciudades: Validación de campo (mínimo 2 caracteres). Si hay varias coincidencias (ej. "Armenia"), muestra una lista para elegir la correcta (nombre, departamento/región y país).
- Clima actual: Muestra temperatura, velocidad del viento, descripción del clima en español y la hora local exacta de la ciudad consultada.
- Historial: Guarda las últimas 5 búsquedas en `localStorage` (sin duplicados). Permite volver a consultar haciendo clic o eliminar elementos individualmente.
- Preferencia de unidad: Permite alternar entre grados Celsius (°C) y Fahrenheit (°F), guardando la elección en el navegador.
- Reto Adicional #26: Implementación de un resumen comparativo que indica si la temperatura máxima de mañana será mayor, menor o igual que la de hoy.
- Manejo de errores: Mensajes claros si la ciudad no existe, si hay fallos de red o si los datos locales están corruptos.
- Diseño responsive: Interfaz adaptada para móviles, tablets y escritorio (Mobile First) sin usar frameworks CSS.

## Tecnologías utilizadas

- HTML5 (Estructura semántica)
- CSS3 (Flexbox, Grid, variables, diseño Mobile First)
- JavaScript (ES6+) (Módulos ES, `async/await`, `fetch`)
- Open-Meteo API (Geocodificación y Pronóstico del clima)
- localStorage (Persistencia de datos)

## Estructura del proyecto

```text
/project
├── index.html          # Estructura principal
├── styles.css          # Estilos y responsive
├── README.md           # Documentación
└── scripts/
    ├── config.js       # Configuración central (URLs, constantes)
    ├── main.js         # Punto de entrada, eventos y coordinación
    ├── api/
    │   └── weatherApi.js    # Peticiones fetch a Open-Meteo
    ├── services/
    │   ├── storageService.js # Manejo seguro de localStorage
    │   └── weatherService.js # Lógica de negocio y Reto 26
    ├── ui/
    │   ├── render.js        # Renderizado en el DOM
    │   └── states.js        # Manejo de mensajes y estado de carga
    └── utils/
        ├── weatherCodes.js  # Traducción de códigos WMO a español
        └── formatters.js    # Formateo de fechas, vientos y temperaturas
