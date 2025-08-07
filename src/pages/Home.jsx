import { useState } from "react";

import axios from "axios";

import SearchBar from "../components/SearchBar";

import BookCard from "../components/BookCard";

 

const Home = () => {

  const [books, setBooks] = useState([]);

 

  const handleSearch = async (filters) => {

    const res = await axios.get("http://localhost:5000/api/books", {

      params: filters

    });

    setBooks(res.data);

  };

 

  const addFavorite = async (bookId) => {

    await axios.post("http://localhost:5000/api/favorites", { bookId });

    alert("Book added to favorites");

  };

 

  return (

    <div>

      <SearchBar onSearch={handleSearch} />

      {books.length > 0 && <h2>Search Results:</h2>}

      {books.map((book) => (

        <BookCard key={book.id} book={book} onFavorite={addFavorite} />

      ))}

    </div>

  );

};

 

export default Home;