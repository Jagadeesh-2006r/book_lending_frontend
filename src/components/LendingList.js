import React, { useEffect, useState } from "react";  //Admin page
import api from "../api";

function LendingList() {
  const [lendings, setLendings] = useState([]);

  const load = async () => {
    const res = await api.get("/lendings");
    setLendings(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleReturn = async (id) => {
    await api.patch(`/lendings/${id}/return`);
    load();
  };

  return (
    <div className="page">
      <h2>All Lendings</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Book</th>
            <th>User</th>
            <th>Issued</th>
            <th>Due</th>
            <th>Status</th>
            <th>Fine</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {lendings.map((l) => (
            <tr key={l._id}>
              <td>{l.book?.title}</td>
              <td>{l.user?.name}</td>
              <td>{new Date(l.issuedAt).toLocaleDateString()}</td>
              <td>{new Date(l.dueAt).toLocaleDateString()}</td>
              <td>{l.status}</td>
              <td>{l.fineAmount}</td>
              <td>
                {!l.returnedAt && (
                  <button onClick={() => handleReturn(l._id)}>
                    Mark Returned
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

export default LendingList;
