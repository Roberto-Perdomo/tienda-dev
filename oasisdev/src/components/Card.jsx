const Card = ({ title, text }) => (
  <div className="card">
    {title && <h3>{title}</h3>}
    <p>{text}</p>
  </div>
);

export default Card;
