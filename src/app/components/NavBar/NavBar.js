import Styles from "./NavBar.module.css";

export default function NavBar() {
  return (
    <nav className={Styles.navbar}>
      <div className={Styles.logoContainer}>
        <a
          href="https://www.nasa.gov/"
          target="_blank"
          rel="noopener noreferrer"
          className="crew-card-link">
          <span className={Styles.agency}>NASA</span>
        </a>

        <div className={Styles.divider}></div>
        <span className={Styles.mission}>ISS TRACKER</span>
      </div>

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

      <div className={Styles.liveStatus}>
        <div className={Styles.blinkDot}></div>
        <span>LIVE FEED</span>
      </div>
    </nav>
  );
}
