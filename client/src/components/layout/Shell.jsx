import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../app/AuthContext";

export function Shell({ title, children }) {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">Finance Dashboard</p>
          <h1>Control Center</h1>
        </div>
        <nav className="nav-list">
          <Link className={pathname === "/" ? "active" : ""} to="/">
            Dashboard
          </Link>
          {user?.role === "admin" ? (
            <Link className={pathname === "/users" ? "active" : ""} to="/users">
              Users
            </Link>
          ) : null}
        </nav>
        <button className="ghost-button" onClick={logout} type="button">
          Sign out
        </button>
      </aside>
      <main className="content">
        <header className="page-header">
          <div>
            <p className="eyebrow">{user?.role}</p>
            <h2>{title}</h2>
          </div>
          <div className="user-chip">
            <strong>{user?.name}</strong>
            <span>{user?.email}</span>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
