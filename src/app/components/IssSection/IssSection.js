"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import IssData from "./IssData";
import styles from "./IssSection.module.css";

// Cargamos el mapa de forma dinámica
const IssMap = dynamic(() => import("./IssMap"), {
  ssr: false,
  loading: () => <div style={{ height: "400px", background: "#000" }} />,
});

export default function IssSection() {
  const [iss, setIss] = useState(null);
  const [country, setCountry] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const fetchIss = async () => {
      try {
        const res = await fetch(
          "https://api.wheretheiss.at/v1/satellites/25544"
        );
        const data = await res.json();
        setIss(data);

        const countryRes = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${data.latitude}&lon=${data.longitude}`
        );
        const countryData = await countryRes.json();
        setCountry(countryData.address?.country || "Océano");
      } catch (err) {
        console.error("Error de telemetría:", err);
      }
    };

    fetchIss();
    const interval = setInterval(fetchIss, 5000);

    // LIMPIEZA TOTAL: Al desmontar, React limpia el intervalo
    return () => {
      clearInterval(interval);
      setMounted(false); // Reseteamos el estado al salir
    };
  }, []);

  // Si no estamos en el cliente, no renderizamos NADA de Leaflet
  if (!mounted)
    return <div style={{ height: "400px", background: "#000" }}></div>;

  return (
    <section className={styles.container} id="mapa">
      {iss && <IssData iss={iss} country={country} />}

      {/* DATO CLAVE: Usamos una "key" única. 
          Si iss es null al inicio, el mapa no se crea. 
          Cuando llega la data, la 'key' cambia y React crea el mapa limpiamente.
      */}
      {iss?.latitude && iss?.longitude ? (
        <div key={`${iss.latitude}-${iss.longitude}`} style={{ width: "100%" }}>
          <IssMap lat={iss.latitude} lon={iss.longitude} country={country} />
        </div>
      ) : (
        <p className={styles.loading}>Sincronizando coordenadas...</p>
      )}
    </section>
  );
}
