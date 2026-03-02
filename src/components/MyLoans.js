import React, { useEffect, useState } from "react";
import api from "../api";

function MyLoans() {
  const [lendings, setLendings] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await api.get("/lendings/me");
      setLendings(res.data);
    };
    load();
  }, []);

  const isOverdue = (l) =>
    !l.returnedAt && new Date(l.dueAt) < new Date();

  return (
    <div className="page">
      <h2>My Loans</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Book</th>
            <th>Issued</th>
            <th>Due</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {lendings.map((l) => (
            <tr key={l._id} className={isOverdue(l) ? "row-overdue" : ""}>
              <td>{l.book?.title}</td>
              <td>{new Date(l.issuedAt).toLocaleDateString()}</td>
              <td>{new Date(l.dueAt).toLocaleDateString()}</td>
              <td>{l.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MyLoans;
