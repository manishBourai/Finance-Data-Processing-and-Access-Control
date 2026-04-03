import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../app/AuthContext";

export function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  if (isAuthenticated) {
    return <Navigate replace to="/" />;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setError("");
      await login(form);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Login failed");
    }
  }

  return (
    <div className="auth-page">
      <form className="card auth-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Assignment Demo</p>
        <h1>Finance Dashboard</h1>
        <p className="muted">Use the seeded credentials from the README.</p>
        <input
          name="email"
          onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
          placeholder="Email"
          required
          type="email"
          value={form.email}
        />
        <input
          name="password"
          onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
          placeholder="Password"
          required
          type="password"
          value={form.password}
        />
        {error ? <p className="error-text">{error}</p> : null}
        <button className="primary-button" type="submit">
          Sign in
        </button>
      </form>
    </div>
  );
}
