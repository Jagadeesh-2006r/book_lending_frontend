import React, { useState } from "react";
import { Routes, Route, Navigate, Link } from "react-router-dom";
import AddBook from "./components/AddBook";
import EditBook from "./components/EditBook";
import BookList from "./components/BookList";
import LendingList from "./components/LendingList";
import MyLoans from "./components/MyLoans";
import Login from "./components/Login";
import Register from "./components/Register";

function App() {
  // NEW: auth state, initialised from localStorage
  const [auth, setAuth] = useState({
    token: localStorage.getItem("token"),
    role: localStorage.getItem("role") || "user"
  });

  const isLoggedIn = () => !!auth.token;
  const getRole = () => auth.role;

  const PrivateRoute = ({ children }) =>
    isLoggedIn() ? children : <Navigate to="/login" />;

  const AdminRoute = ({ children }) =>
    isLoggedIn() && getRole() === "admin" ? children : <Navigate to="/" />;

  const handleLogout = () => {
    localStorage.clear();
    setAuth({ token: null, role: "user" }); // NEW: update state
    window.location.href = "/login";
  };

  return (
    <div>
      <nav className="navbar">
        <Link to="/">Books</Link>

        {isLoggedIn() && (
          <>
            {getRole() !== "admin" && (
              <Link to="/my-loans">My Loans</Link>
            )}

            {getRole() === "admin" && (
              <>
                <Link to="/add-book">Add Book</Link>
                <Link to="/lendings">All Lendings</Link>
              </>
            )}

            <button onClick={handleLogout}>Logout</button>
          </>
        )}

        {!isLoggedIn() && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <PrivateRoute>
              <BookList />
            </PrivateRoute>
          }
        />
        <Route
          path="/add-book"
          element={
            <AdminRoute>
              <AddBook />
            </AdminRoute>
          }
        />
        <Route
          path="/edit-book/:id"
          element={
            <AdminRoute>
              <EditBook />
            </AdminRoute>
          }
        />
        <Route
          path="/lendings"
          element={
            <AdminRoute>
              <LendingList />
            </AdminRoute>
          }
        />
        <Route
          path="/my-loans"
          element={
            <PrivateRoute>
              <MyLoans />
            </PrivateRoute>
          }
        />
        {/* pass setAuth into Login and Register */}
        <Route path="/login" element={<Login setAuth={setAuth} />} />
        <Route path="/register" element={<Register setAuth={setAuth} />} />
      </Routes>
    </div>
  );
}

export default App;
