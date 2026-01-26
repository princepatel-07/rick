// import React from "react";

// const Navbar = () => {
//   return (
//     <nav className="navbar navbar-dark bg-dark navbar-expand-lg">
//       <div className="container">
//         <a className="navbar-brand fw-bold" href="/">
//           🛸 Rick & Morty
//         </a>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <Link className="navbar-brand logo-hover" to="/">
          🛸 Rick & Morty...
      </Link>
    </nav>
  );
}
