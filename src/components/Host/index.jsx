import "./style.scss";

export default function Host({ host }) {
  const [firstName, ...rest] = host.name.split(" ");

  return (
    <div className="host">
      <p className="host__name">
        {firstName}
        <br />
        {rest.join(" ")}
      </p>
      <img className="host__picture" src={host.picture} alt={`Photo de ${host.name}`} />
    </div>
  );
}
