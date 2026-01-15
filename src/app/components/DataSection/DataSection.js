"use client";

import { useState, useEffect } from "react";
import CrewCard from "./CrewCard";
import "./DataSection.css";

//iniciamos la funcion que muestra que astronautas están en la iss
export default function DataSection() {
  //seteamos estados
  const [crew, setCrew] = useState([]);

  //montamos la llamada a la api al renderizar
  useEffect(() => {
    const fetchCrew = async () => {
      //probamos la llamada a la api
      try {
        const res = await fetch(
          "https://api.allorigins.win/raw?url=" +
            encodeURIComponent("http://api.open-notify.org/astros.json")
        );
        const data = await res.json();

        //filtramos a los astronautas que si estén en la iss (la api nos devuelve de otras naves)
        const issPeople = data.people.filter(
          (person) => person.craft === "ISS"
        );

        //seteamos estado con los astronautas que si están en la iss
        setCrew(issPeople);
      } catch (err) {
        //consecuencia si la llamada falla
        console.error("Error al obtener la tripulación:", err);
      }
    };

    //ejecutamos el fetch
    fetchCrew();
  }, []);

  return (
    <section className="data-section-container" id="crew">
      <h2 className="section-title">Tripulación a bordo ({crew.length})</h2>

      <div className="crew-grid">
        {crew.length > 0 ? (
          crew.map((member) => (
            //mapeamos el crew de la iss y lo pasamos como prop a la card
            <CrewCard key={member.name} name={member.name} />
          ))
        ) : (
          //mostramos que carga mientras llamamos a la api o si se tarda la respuesta
          <p style={{ color: "white", textAlign: "center" }}>
            Cargando datos de la ISS...
          </p>
        )}
      </div>
    </section>
  );
}
