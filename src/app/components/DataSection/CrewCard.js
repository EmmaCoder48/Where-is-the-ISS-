export default function CrewCard({ name }) {
  //retornamos la card con el nombre que le pasamos como prop
  return (
    <article className="crew-card">
      <div className="crew-icon-placeholder">👨‍🚀</div>
      <div className="crew-info">
        <h3 className="crew-name">{name}</h3>
      </div>
    </article>
  );
}
