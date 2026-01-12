import styles from "./Hero.module.css";

//iniciamos funcion del hero (página principal)
export default function Hero() {
  return (
    //titulo de la página principal
    <section className={styles.hero} id="hero">
      <div className={styles.overlay}>
        <h1>Where is the ISS?</h1>
      </div>
    </section>
  );
}
