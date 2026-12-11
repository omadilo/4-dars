import React from "react";

export default function Modal({ user, setShowEdit, onAddUser, onDeleteUser }) {
  if (!user) return null;

  return (
    <div className="my-modal-backdrop" onClick={() => setShowEdit(false)}>
      <div className="my-modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="my-modal-header">
          <h3>Foydalanuvchi ma'lumotlari</h3>
          <button
            type="button"
            className="my-modal-close"
            onClick={() => setShowEdit(false)}
          >
            ✕
          </button>
        </div>

        <div className="my-modal-body">
          <div className="my-modal-user-top">
            {user.image && (
              <img
                src={user.image}
                alt={user.name}
                className="my-modal-avatar"
              />
            )}
            <div>
              <h4 className="my-modal-name">
                {user.name} {user.lastname}
              </h4>
              <p className="my-modal-job">{user.job}</p>
            </div>
          </div>

          <div className="my-modal-list">
            <div className="my-modal-row">
              <span>ID:</span>
              <strong>{user.id}</strong>
            </div>
            <div className="my-modal-row">
              <span>Ism:</span>
              <strong>{user.name}</strong>
            </div>
            <div className="my-modal-row">
              <span>Familiya:</span>
              <strong>{user.lastname}</strong>
            </div>
            <div className="my-modal-row">
              <span>Kasbi:</span>
              <strong>{user.job}</strong>
            </div>
            <div className="my-modal-row">
              <span>Yoshi:</span>
              <strong>{user.age}</strong>
            </div>
            <div className="my-modal-row">
              <span>Manzil:</span>
              <strong>{user.address}</strong>
            </div>
            <div className="my-modal-row">
              <span>Rol:</span>
              <strong>{user.role}</strong>
            </div>
          </div>

          <div className="my-modal-btns">
            <button
              type="button"
              className="my-btn-add"
              onClick={() => onAddUser?.(user)}
            >
              Qo‘shish
            </button>
            <button
              type="button"
              className="my-btn-delete"
              onClick={() => onDeleteUser?.(user.id)}
            >
              O‘chirish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
