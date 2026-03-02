import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";


function BookList() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  const fetchBooks = async () => {
    const res = await api.get("/books", {
      params: { search }
    });
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
    // eslint-disable-next-line
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchBooks();
  };

  const role = localStorage.getItem("role") || "user";

  const handleBorrow = async (bookId) => {
    const dueAt = new Date();
    dueAt.setDate(dueAt.getDate() + 7);
    await api.post("/lendings", { bookId, dueAt });
    alert("Book borrowed");
  };

  return (
    <div className="page">
      <h2>Books</h2>
      <form onSubmit={handleSearch}>
        <input
          placeholder="Search by title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <table className="table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Available</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b._id}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>
                {b.copiesAvailable} / {b.copiesTotal}
              </td>
             <td>
            {role === "admin" && (
                <Link to={`/edit-book/${b._id}`}>Edit</Link>
            )}
            {b.copiesAvailable > 0 && (
                <button onClick={() => handleBorrow(b._id)}>
                Borrow
                </button>
            )}
            </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookList;
