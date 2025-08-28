import React from "react";

/**
 * SearchBar
 * Controlled text input used to filter users by name or email.
 */
export default function SearchBar({ query, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search by name or email..."
      value={query}
      onChange={(e) => onChange?.(e.target.value)}
      style={{
        width: "100%",
        padding: 10,
        borderRadius: 8,
        border: "1px solid var(--border)",
      }}
    />
  );
}
