import { useEffect, useState } from "react";

import axios from "axios";

import BookCard from "../components/BookCard";

 

const Favorites = () => {

  const [favorites, setFavorites] = useState([]);

 

  useEffect(() => {

    const fetchFavorites = async () => {

      const res = await axios.get("http://localhost:5000/api/favorites");

      setFavorites(res.data);

    };

    fetchFavorites();

  }, []);

 

  return (

    <div>

      <h2>My Favorite Books</h2>

      {favorites.map((fav) => (

        <BookCard key={fav.id} book={fav.Book} />

      ))}

    </div>

  );

};

 

export default Favorites;

 