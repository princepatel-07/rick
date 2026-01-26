// import React from "react";

// const CharacterCard = ({ character }) => {
//   return (
//     <div className="col-md-4 col-lg-3 mb-4">
//       <div className="card h-100 shadow-sm">
//         <img src={character.image} className="card-img-top" alt={character.name} />
//         <div className="card-body text-center">
//           <h6 className="fw-bold">{character.name}</h6>
//           <span className={`badge 
//             ${character.status === "Alive" ? "bg-success" :
//               character.status === "Dead" ? "bg-danger" : "bg-secondary"}`}>
//             {character.status}
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CharacterCard;

import { Link } from "react-router-dom";

export default function CharacterCard({ data }) {
  return (
    <Link to={`/character/${data.id}`} className="card-link">
      <div className="rm-card">
        <img src={data.image} alt={data.name} />
        <div className="rm-card-body">
          <h5 className="name-hover">{data.name}</h5>
          <p className={`status ${data.status.toLowerCase()}`}>
            ● {data.status} - {data.species}
          </p>
          <small>Last known location:</small>
          <p className="location-hover">{data.location.name}</p>
        </div>
      </div>
    </Link>
  );
}

