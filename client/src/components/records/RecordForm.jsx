import { useEffect, useState } from "react";

const emptyRecord = {
  amount: "",
  type: "expense",
  category: "",
  date: "",
  notes: ""
};

export function RecordForm({ onSubmit, initialValue, disabled }) {
  const [form, setForm] = useState(initialValue || emptyRecord);

  useEffect(() => {
    setForm(
      initialValue
        ? {
            ...initialValue,
            date: initialValue.date?.slice?.(0, 10) || ""
          }
        : emptyRecord
    );
  }, [initialValue]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    await onSubmit({
      ...form,
      amount: Number(form.amount),
      date: new Date(form.date).toISOString()
    });

    if (!initialValue) {
      setForm(emptyRecord);
    }
  }

  return (
    <form className="card form-grid" onSubmit={handleSubmit}>
      <h3>{initialValue ? "Edit record" : "Add record"}</h3>
      <input name="amount" onChange={updateField} placeholder="Amount" required type="number" value={form.amount} />
      <select name="type" onChange={updateField} value={form.type}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>
      <input name="category" onChange={updateField} placeholder="Category" required value={form.category} />
      <input name="date" onChange={updateField} required type="date" value={form.date?.slice?.(0, 10) || form.date} />
      <textarea name="notes" onChange={updateField} placeholder="Notes" rows="3" value={form.notes} />
      <button className="primary-button" disabled={disabled} type="submit">
        {initialValue ? "Save changes" : "Create record"}
      </button>
    </form>
  );
}
