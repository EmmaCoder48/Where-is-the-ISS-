import Styles from "./NavBar.module.css";

/**
 * COMPONENTE: NavBar
 * DESCRIPCIÓN: Barra de navegación principal con accesos directos y estado de conexión.
 */
export default function NavBar() {
  return (
    <nav className={Styles.navbar}>
      {/* IDENTIDAD: Logo de la agencia y nombre del sistema */}
      <div className={Styles.logoContainer}>
        {/* Link oficial: El atributo rel="noopener noreferrer" es vital por seguridad al usar target="_blank" */}
        <a
          href="https://www.nasa.gov/"
          target="_blank"
          rel="noopener noreferrer"
          className="crew-card-link"
        >
          <span className={Styles.agency}>NASA</span>
        </a>

        <div className={Styles.divider}></div>
        <span className={Styles.mission}>ISS TRACKER</span>
      </div>

      {/* MENÚ DE NAVEGACIÓN: Anchor links para navegación interna (Single Page Application feel) */}
      <ul className={Styles.navLinks}>
        <li>
          <a href="#hero">HOME</a>
        </li>
        <li>
          <a href="#mapa">Where is ISS?</a>
        </li>
        <li>
          <a href="#crew">CREW</a>
        </li>
      </ul>

      {/* INDICADOR DE TRANSMISIÓN: Refuerza la idea de que los datos son en tiempo real */}
      <div className={Styles.liveStatus}>
        {/* Este punto usa la misma lógica de animación que el panel de datos para mantener consistencia visual */}
        <div className={Styles.blinkDot}></div>
        <span>LIVE FEED</span>
      </div>
    </nav>
  );
}