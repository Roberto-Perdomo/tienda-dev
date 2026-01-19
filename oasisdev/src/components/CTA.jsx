const CTA = () => {
  const phone = "57322 6824741"; // ← cambia por tu número
  const message = encodeURIComponent(
    "Hola, me gustaría agendar una asesoría gratuita sobre desarrollo de software."
  );

  return (
    <section className="cta">
      <h2>Contactanos </h2>
      <p>
        En <strong>Oasisdev</strong> no solo desarrollamos software,
        creamos soluciones que generan impacto real en tu negocio.
      </p>
      <a
        className="btn"
        href={`https://wa.me/${phone}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Agenda una asesoría gratuita
      </a>
    </section>
  );
};

export default CTA;
