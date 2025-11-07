import React from "react";
import { Link } from "react-router-dom";

const works = [
  { id: 1, title: "Гамлет" },
  { id: 2, title: "Приборкання норовливої" },
  { id: 3, title: "Ромео і Джульєтта" }
];

export const Works = () => {
  return (
    <div>
      <h2>Найвідоміші твори Шекспіра</h2>
      <ul>
        {works.map((work) => (
          <li key={work.id}>
            <Link to={`/work/${work.id}`}>{work.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
