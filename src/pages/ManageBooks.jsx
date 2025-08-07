import React, { useEffect, useState } from "react";

import axios from "axios";

 

const ManageBooks = () => {

  const [books, setBooks] = useState([]);

  const [formData, setFormData] = useState({

    title: "",

    author: "",

    genre: "",

    year: "",

    description: "",

    coverImage: ""

  });

  const [editId, setEditId] = useState(null); // 👈 to track which book is being edited

 

  const fetchBooks = async () => {

    const res = await axios.get("http://localhost:5000/api/books");

    setBooks(res.data);

  };

 

  useEffect(() => {

    fetchBooks();

  }, []);

 

  const handleChange = (e) => {

    setFormData({ ...formData, [e.target.name]: e.target.value });

  };

 

  const handleAddOrUpdate = async () => {

    if (editId) {

      // ✅ Update existing book

      await axios.put(`http://localhost:5000/api/books/${editId}`, formData);

    } else {

      // ✅ Add new book

      await axios.post("http://localhost:5000/api/books", formData);

    }

    setFormData({

      title: "",

      author: "",

      genre: "",

      year: "",

      description: "",

      coverImage: ""

    });

    setEditId(null);

    fetchBooks();

  };

 

  const handleEdit = (book) => {

    setFormData({

      title: book.title,

      author: book.author,

      genre: book.genre,

      year: book.year,

      description: book.description,

      coverImage: book.coverImage

    });

    setEditId(book.id); // 👈 set book id for update

  };

 

  const handleDelete = async (id) => {

    await axios.delete(`http://localhost:5000/api/books/${id}`);

    fetchBooks();

  };

 

  return (

    <div>

      <h2>Manage Books (CRUD)</h2>

      <div style={{ marginBottom: "20px" }}>

        <input name="title" placeholder="Title" onChange={handleChange} value={formData.title} />

        <input name="author" placeholder="Author" onChange={handleChange} value={formData.author} />

        <input name="genre" placeholder="Genre" onChange={handleChange} value={formData.genre} />

        <input name="year" placeholder="Year" onChange={handleChange} value={formData.year} />

        <input name="description" placeholder="Description" onChange={handleChange} value={formData.description} />

        <input name="coverImage" placeholder="Cover Image URL" onChange={handleChange} value={formData.coverImage} />

        <button onClick={handleAddOrUpdate}>{editId ? "Update Book" : "Add Book"}</button>

      </div>

 

      <table style={{ margin: "auto", borderCollapse: "collapse" }}>

        <thead>

          <tr>

            <th style={{ border: "1px solid #ccc", padding: "5px" }}>ID</th>

            <th style={{ border: "1px solid #ccc", padding: "5px" }}>Title</th>

            <th style={{ border: "1px solid #ccc", padding: "5px" }}>Author</th>

            <th style={{ border: "1px solid #ccc", padding: "5px" }}>Actions</th>

          </tr>

        </thead>

        <tbody>

          {books.map(book => (

            <tr key={book.id}>

              <td style={{ border: "1px solid #ccc", padding: "5px" }}>{book.id}</td>

              <td style={{ border: "1px solid #ccc", padding: "5px" }}>{book.title}</td>

              <td style={{ border: "1px solid #ccc", padding: "5px" }}>{book.author}</td>

              <td style={{ border: "1px solid #ccc", padding: "5px" }}>

                <button onClick={() => handleEdit(book)}>Edit</button>{" "}

                <button onClick={() => handleDelete(book.id)}>Delete</button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

};

 

export default ManageBooks;