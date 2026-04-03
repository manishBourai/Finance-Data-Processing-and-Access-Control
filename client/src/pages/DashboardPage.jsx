import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { dashboardApi, recordsApi } from "../api/services";
import { useAuth } from "../app/AuthContext";
import { Shell } from "../components/layout/Shell.jsx";
import { RecordForm } from "../components/records/RecordForm.jsx";
import { RecordTable } from "../components/records/RecordTable.jsx";

const defaultFilters = {
  type: "",
  category: "",
  startDate: "",
  endDate: ""
};

export function DashboardPage() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [records, setRecords] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState(defaultFilters);
  const [draftFilters, setDraftFilters] = useState(defaultFilters);
  const [editingRecord, setEditingRecord] = useState(null);

  async function loadData() {
    const requests = [dashboardApi.getSummary()];

    if (user?.role !== "viewer") {
      requests.push(recordsApi.list(filters), dashboardApi.getFilters());
    }

    const [summaryResponse, recordsResponse, filterResponse] = await Promise.all(requests);
    setSummary(summaryResponse);
    setRecords(recordsResponse?.records || []);
    setCategories(filterResponse?.categories || []);
  }

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user, filters]);

  async function createRecord(payload) {
    await recordsApi.create(payload);
    await loadData();
  }

  async function updateRecord(payload) {
    await recordsApi.update(editingRecord._id, payload);
    setEditingRecord(null);
    await loadData();
  }

  async function deleteRecord(recordId) {
    await recordsApi.remove(recordId);
    await loadData();
  }

  const canReadRecords = user?.role === "admin" || user?.role === "analyst";
  const canManage = user?.role === "admin";

  return (
    <Shell title="Dashboard">
      {summary ? (
        <div className="content-grid">
          <section className="card stats-grid">
            <div>
              <p className="muted">Income</p>
              <strong>${summary.overview.totalIncome.toLocaleString()}</strong>
            </div>
            <div>
              <p className="muted">Expenses</p>
              <strong>${summary.overview.totalExpenses.toLocaleString()}</strong>
            </div>
            <div>
              <p className="muted">Net Balance</p>
              <strong>${summary.overview.netBalance.toLocaleString()}</strong>
            </div>
          </section>

          <section className="card">
            <div className="section-title">
              <h3>Monthly Trend</h3>
            </div>
            <div className="chart-wrap">
              <ResponsiveContainer height={280} width="100%">
                <BarChart data={summary.monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="label" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="total" fill="#0b6e4f" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {canManage ? (
            <RecordForm
              disabled={false}
              initialValue={editingRecord}
              onSubmit={editingRecord ? updateRecord : createRecord}
            />
          ) : null}
          {canReadRecords ? (
            <>
              <section className="card form-grid">
                <div className="section-title">
                  <h3>Filter Records</h3>
                  <button
                    className="ghost-inline-button"
                    onClick={() => {
                      setDraftFilters(defaultFilters);
                      setFilters(defaultFilters);
                    }}
                    type="button"
                  >
                    Reset
                  </button>
                </div>
                <div className="filter-grid">
                  <select
                    name="type"
                    onChange={(event) => setDraftFilters((current) => ({ ...current, type: event.target.value }))}
                    value={draftFilters.type}
                  >
                    <option value="">All Types</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                  </select>
                  <select
                    name="category"
                    onChange={(event) => setDraftFilters((current) => ({ ...current, category: event.target.value }))}
                    value={draftFilters.category}
                  >
                    <option value="">All Categories</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  <input
                    name="startDate"
                    onChange={(event) => setDraftFilters((current) => ({ ...current, startDate: event.target.value }))}
                    type="date"
                    value={draftFilters.startDate}
                  />
                  <input
                    name="endDate"
                    onChange={(event) => setDraftFilters((current) => ({ ...current, endDate: event.target.value }))}
                    type="date"
                    value={draftFilters.endDate}
                  />
                </div>
                <div className="filter-actions">
                  <button className="primary-button" onClick={() => setFilters(draftFilters)} type="button">
                    Apply Filters
                  </button>
                  {canManage && editingRecord ? (
                    <button className="secondary-button" onClick={() => setEditingRecord(null)} type="button">
                      Cancel Edit
                    </button>
                  ) : null}
                </div>
              </section>
              <RecordTable canManage={canManage} onDelete={deleteRecord} onEdit={setEditingRecord} records={records} />
            </>
          ) : (
            <section className="card">
              <div className="section-title">
                <h3>Viewer Access</h3>
              </div>
              <p className="muted">
                Viewers can access dashboard summaries and insights, but cannot open financial record listings or manage data.
              </p>
            </section>
          )}
        </div>
      ) : (
        <div className="centered">Loading dashboard...</div>
      )}
    </Shell>
  );
}
