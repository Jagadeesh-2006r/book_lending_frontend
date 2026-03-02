import React, { useEffect, useState } from "react";
import api from "../api";
import { useNavigate, useParams } from "react-router-dom";

function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    author: "",
    isbn: "",
    category: "",
    copiesTotal: 1,
    copiesAvailable: 1
  });

  useEffect(() => {
    const load = async () => {
      const res = await api.get(`/books/${id}`);
      setForm(res.data);
    };
    load();
  }, [id]);

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    await api.put(`/books/${id}`, form);
    navigate("/");
  };

  return (
    <div className="page">
      <h2>Edit Book</h2>
      <form onSubmit={onSubmit}>
        <input
          name="title"
          value={form.title}
          onChange={onChange}
        />
        <input
          name="author"
          value={form.author}
          onChange={onChange}
        />
        <input
          name="isbn"
          value={form.isbn}
          onChange={onChange}
        />
        <input
          name="category"
          value={form.category}
          onChange={onChange}
        />
        <input
          name="copiesTotal"
          type="number"
          value={form.copiesTotal}
          onChange={onChange}
        />
        <input
          name="copiesAvailable"
          type="number"
          value={form.copiesAvailable}
          onChange={onChange}
        />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default EditBook;
