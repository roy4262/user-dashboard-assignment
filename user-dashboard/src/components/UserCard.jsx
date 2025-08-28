import React from "react";

/**
 * UserCard
 * Small presentational component showing a user avatar, name, email and a favorite toggle.
 */
export default function UserCard({
  user,
  isFavorite,
  onClick,
  onToggleFavorite,
}) {
  return (
    <div
      className="user-card"
      onClick={() => onClick?.(user)}
      style={{
        display: "flex",
        gap: "12px",
        alignItems: "center",
        padding: "12px",
        border: "1px solid var(--border)",
        borderRadius: 8,
        cursor: "pointer",
        background: "var(--card-bg)",
      }}
    >
      <img
        src={user.avatar}
        alt={`${user.first_name} ${user.last_name}`}
        width={56}
        height={56}
        style={{ borderRadius: "50%" }}
      />
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600 }}>
          {user.first_name} {user.last_name}
        </div>
        <div style={{ color: "var(--muted)" }}>{user.email}</div>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite?.(user.id);
        }}
        aria-label={isFavorite ? "Remove favorite" : "Add favorite"}
        title={isFavorite ? "Remove favorite" : "Add favorite"}
      >
        {isFavorite ? "★" : "☆"}
      </button>
    </div>
  );
}
