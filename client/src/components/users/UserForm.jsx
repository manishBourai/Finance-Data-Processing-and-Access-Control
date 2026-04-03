import { useState } from "react";

const defaults = {
  name: "",
  email: "",
  password: "",
  role: "viewer",
  isActive: true
};

export function UserForm({ onSubmit }) {
  const [form, setForm] = useState(defaults);

  async function handleSubmit(event) {
    event.preventDefault();
    await onSubmit(form);
    setForm(defaults);
  }

  function updateField(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value
    }));
  }

  return (
    <form className="card form-grid" onSubmit={handleSubmit}>
      <h3>Create user</h3>
      <input name="name" onChange={updateField} placeholder="Name" required value={form.name} />
      <input name="email" onChange={updateField} placeholder="Email" required type="email" value={form.email} />
      <input name="password" onChange={updateField} placeholder="Password" required type="password" value={form.password} />
      <select name="role" onChange={updateField} value={form.role}>
        <option value="viewer">Viewer</option>
        <option value="analyst">Analyst</option>
        <option value="admin">Admin</option>
      </select>
      <label className="checkbox-row">
        <input checked={form.isActive} name="isActive" onChange={updateField} type="checkbox" />
        Active
      </label>
      <button className="primary-button" type="submit">
        Save user
      </button>
    </form>
  );
}
