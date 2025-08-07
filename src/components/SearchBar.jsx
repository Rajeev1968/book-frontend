import { useState } from "react";

 

const SearchBar = ({ onSearch }) => {

  const [filters, setFilters] = useState({

    title: "",

    author: "",

    genre: ""

  });

 

  const handleChange = (e) => {

    setFilters({ ...filters, [e.target.name]: e.target.value });

  };

 

  return (

    <div>

      <input name="title" placeholder="Title" onChange={handleChange} />

      <input name="author" placeholder="Author" onChange={handleChange} />

      <input name="genre" placeholder="Genre" onChange={handleChange} />

      <button onClick={() => onSearch(filters)}>Search</button>

    </div>

  );

};

 

export default SearchBar;

 