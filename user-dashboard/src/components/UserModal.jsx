import React from "react";

/**
 * UserModal
 * Simple modal overlay showing selected user details.
 */
export default function UserModal({ user, onClose }) {
  if (!user) return null;
  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--bg)",
          color: "var(--fg)",
          padding: 24,
          borderRadius: 12,
          width: 360,
        }}
      >
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <img
            src={user.avatar}
            alt={`${user.first_name} ${user.last_name}`}
            width={80}
            height={80}
            style={{ borderRadius: "50%" }}
          />
          <div>
            <h2 style={{ margin: 0 }}>
              {user.first_name} {user.last_name}
            </h2>
            <div>{user.email}</div>
          </div>
        </div>
        <div style={{ marginTop: 16, textAlign: "right" }}>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
