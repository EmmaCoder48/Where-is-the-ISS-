"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import styles from "./IssMap.module.css";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// CONFIGURACIÓN DE ICONOS: Solución al bug de Leaflet con Webpack/Next.js
// Reasignamos las rutas de los iconos predeterminados que se rompen al compilar
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// ICONO PERSONALIZADO: Usamos una imagen de la ISS para mejorar la identidad visual
const issIcon = L.icon({
  iconUrl: "/images/icons/iss.png",
  iconSize: [65, 65],
  iconAnchor: [40, 40], // Centramos el icono exactamente sobre la coordenada
});

/**
 * COMPONENTE: IssMap
 * DESCRIPCIÓN: Renderiza un mapa interactivo con la posición actual de la estación.
 * PROPS: lat, lon (coordenadas dinámicas) y country (ubicación actual).
 */
export default function IssMap({ lat, lon, country }) {
  return (
    <MapContainer
      center={[lat, lon]}
      zoom={3}
      minZoom={3} // Evitamos que el usuario se aleje demasiado y pierda el detalle
      maxZoom={6}
      worldCopyJump={true} // Permite que el marcador sea continuo si cruza el meridiano 180
      /* LIMITACIÓN GEOGRÁFICA: Evitamos que el mapa se desplace al infinito (efecto rebote) */
      maxBounds={[
        [-90, -180],
        [90, 180],
      ]}
      maxBoundsViscosity={1.0} // Hace que los límites se sientan "sólidos"
      className={styles.map}>
      {/* CAPA DE MAPA: Usamos OpenStreetMap por ser open-source y ligero */}
      <TileLayer
        noWrap={true} // Evita que el mapa se repita horizontalmente
        attribution="© OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* MARCADOR EN TIEMPO REAL: Se reposiciona automáticamente según el estado del padre */}
      <Marker position={[lat, lon]} icon={issIcon}>
        <Popup>
          <div style={{ textAlign: "center", fontFamily: "monospace" }}>
            🛰️ ESTACIÓN ESPACIAL INTERNACIONAL <br />
            <strong>{country ? `Sobre: ${country}` : "Sobre el océano"}</strong>
          </div>
        </Popup>
      </Marker>
    </MapContainer>
  );
}
