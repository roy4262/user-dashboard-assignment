import "./App.css";
import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUsers,
  fetchUserById,
  setPage,
  setSelectedUser,
  toggleFavorite,
  setTheme,
} from "../store/usersSlice";
import UserCard from "./components/UserCard";
import Pagination from "./components/Pagination";
import SearchBar from "./components/SearchBar";
import UserModal from "./components/UserModal";

/**
 * App
 * High-level container for the User Directory.
 * Responsibilities:
 * - Loads users for the current page via Redux thunks
 * - Provides search, pagination, theme toggle
 * - Opens a modal with user details
 */
function App() {
  const dispatch = useDispatch();

  // Select Redux state for users domain
  const {
    list,
    page,
    total_pages,
    loading,
    error,
    selectedUser,
    favorites,
    theme,
  } = useSelector((s) => s.users);

  // Local UI state for search query
  const [query, setQuery] = useState("");

  // Fetch users whenever the page changes
  useEffect(() => {
    dispatch(fetchUsers({ page }));
  }, [dispatch, page]);

  // Apply theme to the document root for CSS variables
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Client-side filtering (name or email) on the current page list
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter((u) => {
      const name = `${u.first_name} ${u.last_name}`.toLowerCase();
      return name.includes(q) || u.email.toLowerCase().includes(q);
    });
  }, [list, query]);

  // Open a user detail modal and optionally refresh data from API
  const openUser = (user) => {
    dispatch(setSelectedUser(user));
    dispatch(fetchUserById(user.id));
  };

  return (
    <div
      className="container"
      style={{ maxWidth: 800, margin: "0 auto", padding: 16 }}
    >
      {/* Header with title and theme toggle */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <h1 style={{ margin: 0 }}>User Directory</h1>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button
            onClick={() =>
              dispatch(setTheme(theme === "light" ? "dark" : "light"))
            }
          >
            {theme === "light" ? "Dark" : "Light"} Mode
          </button>
        </div>
      </header>

      {/* Search input */}
      <SearchBar query={query} onChange={setQuery} />

      {/* Loader and error UI */}
      {loading && <div style={{ marginTop: 16 }}>Loading...</div>}
      {error && (
        <div style={{ color: "red", marginTop: 16 }}>
          {error}
          <button
            style={{ marginLeft: 8 }}
            onClick={() => dispatch(fetchUsers({ page }))}
          >
            Retry
          </button>
        </div>
      )}

      {/* User list */}
      {!loading && !error && (
        <div style={{ display: "grid", gap: 12, marginTop: 16 }}>
          {filtered.map((u) => (
            <UserCard
              key={u.id}
              user={u}
              isFavorite={favorites.includes(u.id)}
              onClick={openUser}
              onToggleFavorite={(id) => dispatch(toggleFavorite(id))}
            />
          ))}
          {filtered.length === 0 && <div>No users found.</div>}
        </div>
      )}

      {/* Pagination controls */}
      <Pagination
        page={page}
        totalPages={total_pages}
        onChange={(p) => dispatch(setPage(p))}
      />

      {/* User details modal */}
      <UserModal
        user={selectedUser}
        onClose={() => dispatch(setSelectedUser(null))}
      />
    </div>
  );
}

export default App;
