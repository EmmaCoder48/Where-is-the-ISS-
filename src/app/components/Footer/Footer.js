import Styles from "./Footer.module.css";

//iniciamos la funcion del footer
export default function Footer() {
  // obtenemos el año actual
  const currentYear = new Date().getFullYear();

  return (
    <footer className={Styles.footer}>
      <div className={Styles.footerContent}>
        {/* SECCIÓN IZQUIERDA: Estado del sistema en tiempo real */}
        <div className={Styles.section}>
          <div className={Styles.statusContainer}>
            {/* Animación de pulso definida en CSS para indicar que el sistema está "vivo" */}
            <div className={Styles.pulseDot}></div>
            <span className={Styles.statusText}>
              SYSTEM STATUS: OPERATIONAL
            </span>
          </div>
          <p className={Styles.techText}>TERMINAL_ID: ISS_TRACKER_V2</p>
        </div>

        {/* SECCIÓN CENTRAL: Identidad visual y año de misión */}
        <div className={Styles.sectionCenter}>
          <h2 className={Styles.logo}>NASA</h2>
          <p className={Styles.copyright}>
            © {currentYear} SPACE EXPLORATION DATA ARCHIVE
          </p>
        </div>

        {/* SECCIÓN DERECHA: Datos de telemetría y fuente de información */}
        <div className={Styles.sectionRight}>
          <p className={Styles.techText}>SOURCE: NASA_OPEN_API</p>
          {/* Coordenadas reales del Centro Espacial Johnson en Houston */}
          <p className={Styles.techText}>HQ: 29.5593° N, 95.0900° W</p>
        </div>
      </div>
    </footer>
  );
}
