import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function CharacterDetails() {
  const { id } = useParams();
  const [c, setC] = useState(null);

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then(res => res.json())
      .then(setC);
  }, [id]);

  if (!c) return <p className="text-center">Loading...</p>;

  return (
    <div className="details">
      <img src={c.image} alt={c.name} />
      <h2>{c.name}</h2>
      <p>Status: {c.status}</p>
      <p>Species: {c.species}</p>
      <p>Origin: {c.origin.name}</p>
    </div>
  );
}
