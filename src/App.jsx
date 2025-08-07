import React from "react";

import Home from "./pages/Home";

import Favorites from "./pages/Favorites";

import ManageBooks from "./pages/ManageBooks";

 

const App = () => {

  const [page, setPage] = React.useState("home");

 

  return (

    <div style={{ padding: "20px", textAlign: "center" }}>

      <h1>📚 Book Finder</h1>

      <nav>

        <button onClick={() => setPage("home")}>Home</button>

        <button onClick={() => setPage("favorites")}>Favorites</button>

        <button onClick={() => setPage("manage")}>Manage Books</button>

      </nav>

 

      {page === "home" && <Home />}

      {page === "favorites" && <Favorites />}

      {page === "manage" && <ManageBooks />}

    </div>

  );

};

 

export default App;