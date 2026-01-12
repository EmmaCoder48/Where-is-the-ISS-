# 🛰️ ISS Command Center | Real-Time Orbital Tracking

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)](https://reactjs.org/)
[![NASA](https://img.shields.io/badge/Data_Source-NASA_API-red?style=for-the-badge)](https://wheretheiss.at/w/developer)

## 🚀 Desafíos Técnicos y Soluciones

### 1. El Reto del SSR (Server-Side Rendering) vs Leaflet

**Problema:** Leaflet depende directamente del objeto `window`, lo que provoca errores de compilación en Next.js al intentar renderizar en el servidor.
**Solución:** Implementé una estrategia de **Hydration Guard** combinada con `next/dynamic`. El mapa solo se instancia tras confirmar que el componente ha sido montado en el cliente (`mounted: true`), evitando fugas de memoria y errores de `appendChild`.

### 2. Estética "Dark Space" sin APIs de Pago

**Problema:** Los mapas estándar de OpenStreetMap son claros y rompen la estética espacial.
**Solución:** En lugar de usar servicios de pago, apliqué un **Hack de Filtros CSS** (`invert`, `hue-rotate`, `brightness`) para transformar cartografía estándar en un radar táctico nocturno de alto contraste.

## 🛠️ Stack Tecnológico

- **Framework:** Next.js 15 (App Router)
- **Map Engine:** Leaflet & React-Leaflet
- **Styling:** CSS Modules (Glassmorphism & Orbital Animations)
- **API:** WhereTheISS (Telemetría) & Nominatim (Reverse Geocoding)

## 📡 Características Principales

- **Live Polling:** Actualización automática cada 5 segundos sin recargar la página.
- **Geocoding Inverso:** Identificación automática del país o cuerpo de agua sobre el que orbita la ISS.
- **Responsive Grid:** Layout dinámico que se adapta de un centro de mando dual a una vista móvil vertical.

---
