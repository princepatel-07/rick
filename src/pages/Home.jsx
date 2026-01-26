// import React, { useEffect, useState } from "react";
// import CharacterCard from "../components/CharacterCard";

// const Home = () => {
//   const [characters, setCharacters] = useState([]);
//   const [page, setPage] = useState(1);

//   useEffect(() => {
//     fetch(`https://rickandmortyapi.com/api/character?page=${page}`)
//       .then(res => res.json())
//       .then(data => setCharacters(data.results));
//   }, [page]);

//   return (
//     <div className="container my-4">
//       <div className="row">
//         {characters.map(character => (
//           <CharacterCard key={character.id} character={character} />
//         ))}
//       </div>

//       {/* Pagination */}
//       <div className="d-flex justify-content-center gap-3 mt-4">
//         <button 
//           className="btn btn-outline-primary"
//           disabled={page === 1}
//           onClick={() => setPage(page - 1)}>
//           Prev
//         </button>

//         <button 
//           className="btn btn-outline-primary"
//           onClick={() => setPage(page + 1)}>
//           Next
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Home;


import { useEffect, useState } from "react";
import CharacterCard from "../components/CharacterCard";
import Loader from "../components/Loader";

export default function Home() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://rickandmortyapi.com/api/character?page=${page}&name=${search}`)
      .then(res => res.json())
      .then(res => {
        setData(res.results || []);
        setLoading(false);
      });
  }, [page, search]);

  return (
    <div className="container my-4">
      <input
        className="search-input"
        placeholder="Search character..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? <Loader /> :
        <div className="grid">
          {data.map(c => <CharacterCard key={c.id} data={c} />)}
        </div>
      }

      <div className="pagination">
        <button onClick={() => setPage(p => p - 1)} disabled={page === 1}>
          ◀ Prev
        </button>
        <span>{page}</span>
        <button onClick={() => setPage(p => p + 1)}>
          Next ▶
        </button>
      </div>
    </div>
  );
}
