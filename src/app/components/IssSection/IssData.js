import Styles from "./IssData.module.css";

export default function IssData({ iss, country }) {
  return (
    <div className={Styles.panelContainer}>
      <div className={Styles.dataCard}>
        {/* ENCABEZADO: Indicador visual de datos en vivo */}
        <div className={Styles.header}>
          <div className={Styles.liveDot}></div>
          <h2 className={Styles.headerTitle}>ORBITAL POSITION</h2>
        </div>

        <div className={Styles.grid}>
          {/* LATITUD: Formateo a 4 decimales para precisión técnica */}
          <div className={Styles.item}>
            <span className={Styles.label}>LATITUD</span>
            <span className={Styles.value}>{iss.latitude.toFixed(4)}°</span>
          </div>

          {/* LONGITUD: Formateo a 4 decimales */}
          <div className={Styles.item}>
            <span className={Styles.label}>LONGITUD</span>
            <span className={Styles.value}>{iss.longitude.toFixed(4)}°</span>
          </div>

          {/* VELOCIDAD: Redondeo a entero para facilitar la lectura rápida */}
          <div className={Styles.item}>
            <span className={Styles.label}>VELOCIDAD</span>
            <span className={Styles.value}>
              {iss.velocity.toFixed(0)}
              <span className={Styles.unit}>km/h</span>
            </span>
          </div>

          {/* ESTADO/UBICACIÓN: Lógica condicional para zonas sin soberanía (Océanos) */}
          <div className={Styles.item}>
            <span className={Styles.label}>ESTADO ACTUAL</span>
            <span className={`${Styles.value} ${Styles.country}`}>
              {/* Si la API no devuelve un país, asumimos que está sobre aguas internacionales */}
              {country || "Sobre el Océano"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
