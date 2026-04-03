import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { usersApi } from "../api/services";
import { useAuth } from "../app/AuthContext";
import { Shell } from "../components/layout/Shell.jsx";
import { UserForm } from "../components/users/UserForm.jsx";

export function UsersPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);

  async function loadUsers() {
    const response = await usersApi.list();
    setUsers(response.users);
  }

  useEffect(() => {
    loadUsers();
  }, []);

  if (user?.role !== "admin") {
    return <Navigate replace to="/" />;
  }

  return (
    <Shell title="User Management">
      <div className="content-grid">
        <UserForm
          onSubmit={async (payload) => {
            await usersApi.create(payload);
            await loadUsers();
          }}
        />

        <div className="card">
          <div className="section-title">
            <h3>Users</h3>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {users.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.role}</td>
                  <td>{item.isActive ? "Active" : "Inactive"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Shell>
  );
}
