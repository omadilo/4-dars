import React, { useState } from "react";
import { users as data } from "./Data/users";
import Modal from "./Component/Modal";

function App() {
  const [users, setUsers] = useState(data);
  const [showEdit, setShowEdit] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleEditClick = (user) => {
    setSelectedUser(user);
    setShowEdit(true);
  };

  const handleCloseModal = () => {
    setShowEdit(false);
    setSelectedUser(null);
  };

  const handleAddUser = (user) => {
    const newUser = {
      ...user,
      id: users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1,
    };
    setUsers((prev) => [...prev, newUser]);
    handleCloseModal();
  };

  const handleDeleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    handleCloseModal();
  };

  return (
    <div className="app">
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>LastName</th>
            <th>Job</th>
            <th>Age</th>
            <th>Address</th>
            <th>Image</th>
            <th>Role</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.lastname}</td>
              <td>{user.job}</td>
              <td>{user.age}</td>
              <td>{user.address}</td>
              <td className="image-cell">
                <div className="image-box">
                  {user.image && <img src={user.image} alt={user.name} />}
                </div>
              </td>
              <td>{user.role}</td>
              <td>
                <button
                  onClick={() => handleEditClick(user)}
                  className="showEdit"
                >
                  Edit
                </button>
              </td>
              <td>
                <button
                  onClick={() => handleDeleteUser(user.id)}
                  className="showDalte"
                >
                  Deletee
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showEdit && (
        <Modal
          user={selectedUser}
          setShowEdit={setShowEdit}
          onAddUser={handleAddUser}
          onDeleteUser={handleDeleteUser}
        />
      )}
    </div>
  );
}

export default App;
