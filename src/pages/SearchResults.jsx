import React, { useState, useEffect } from 'react';

import axios from 'axios';

import { Link } from 'react-router-dom';

import SearchBar from '../components/SearchBar';

import BookCard from '../components/BookCard';

 

const SearchResults = () => {

  const [books, setBooks] = useState([]);

  const [searchFilters, setSearchFilters] = useState({

    title: '',

    author: '',

    genre: ''

  });

 

  // Fetch all books initially or when filters change

  useEffect(() => {

    fetchBooks();

  }, []);

 

  const fetchBooks = async (filters = {}) => {

    try {

      const response = await axios.get('http://localhost:5000/api/books', {

        params: filters

      });

      setBooks(response.data);

    } catch (error) {

      console.error('Error fetching books:', error);

    }

  };

 

  const handleSearch = (title, author, genre) => {

    const filters = { title, author, genre };

    setSearchFilters(filters);

    fetchBooks(filters);

  };

 

  return (

    <div style={{ textAlign: 'center', padding: '20px' }}>

      <h1>Book Search Results</h1>

 

      {/* Navbar */}

      <div style={{ marginBottom: '20px' }}>

        <Link to="/" style={linkStyle}>Home</Link>

        <Link to="/favorites" style={linkStyle}>Favorites</Link>

        <Link to="/manage-books" style={linkStyle}>Manage Books</Link>

      </div>

 

      {/* Search Bar */}

      <SearchBar onSearch={handleSearch} />

 

      {/* Books */}

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>

        {books.length > 0 ? (

          books.map((book) => (

            <BookCard key={book.id} book={book} />

          ))

        ) : (

          <p>No books found.</p>

        )}

      </div>

    </div>

  );

};

 

const linkStyle = {

  margin: '0 10px',

  textDecoration: 'none',

  backgroundColor: '#007bff',

  color: '#fff',

  padding: '8px 12px',

  borderRadius: '4px'

};

 

export default SearchResults;