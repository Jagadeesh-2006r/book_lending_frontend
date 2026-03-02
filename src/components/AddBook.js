import React, { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

function AddBook() {
  const [form, setForm] = useState({
    title: "",
    author: "",
    isbn: "",
    category: "",
    copiesTotal: 1
  });
  const navigate = useNavigate();

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    await api.post("/books", {
      ...form,
      copiesTotal: Number(form.copiesTotal),
      copiesAvailable: Number(form.copiesTotal)
    });
    navigate("/");
  };

  return (
    <div className="page">
      <h2>Add Book</h2>
      <form onSubmit={onSubmit}>
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={onChange}
        />
        <input
          name="author"
          placeholder="Author"
          value={form.author}
          onChange={onChange}
        />
        <input
          name="isbn"
          placeholder="ISBN"
          value={form.isbn}
          onChange={onChange}
        />
        <input
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={onChange}
        />
        <input
          name="copiesTotal"
          type="number"
          min="1"
          value={form.copiesTotal}
          onChange={onChange}
        />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default AddBook;
