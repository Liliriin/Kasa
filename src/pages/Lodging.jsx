import { Navigate, useParams } from "react-router-dom";
import Carousel from "../components/Carousel";
import Collapse from "../components/Collapse";
import Host from "../components/Host";
import Rating from "../components/Rating";
import Tag from "../components/Tag";
import logements from "../data/logements.json";
import "./Lodging.scss";

export default function Lodging() {
  const { id } = useParams();
  const logement = logements.find((item) => item.id === id);

  if (!logement) return <Navigate to="/404" replace />;

  const { title, pictures, location, tags, host, rating, description, equipments } = logement;

  return (
    <article className="lodging">
      <Carousel pictures={pictures} title={title} />

      <div className="lodging__header">
        <div className="lodging__info">
          <h1 className="lodging__title">{title}</h1>
          <p className="lodging__location">{location}</p>
          <ul className="lodging__tags">
            {tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </ul>
        </div>

        <div className="lodging__aside">
          <Host host={host} />
          <Rating value={rating} />
        </div>
      </div>

      <div className="lodging__collapses">
        <Collapse title="Description">
          <p>{description}</p>
        </Collapse>
        <Collapse title="Équipements">
          <ul>
            {equipments.map((equipment) => (
              <li key={equipment}>{equipment}</li>
            ))}
          </ul>
        </Collapse>
      </div>
    </article>
  );
}
