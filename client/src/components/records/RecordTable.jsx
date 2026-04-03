import { format } from "date-fns";

export function RecordTable({ records, canManage, onDelete, onEdit }) {
  return (
    <div className="card">
      <div className="section-title">
        <h3>Financial Records</h3>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Notes</th>
            <th>Created By</th>
            {canManage ? <th>Actions</th> : null}
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <tr key={record._id}>
              <td>{format(new Date(record.date), "dd MMM yyyy")}</td>
              <td>{record.category}</td>
              <td>{record.type}</td>
              <td>${record.amount.toLocaleString()}</td>
              <td>{record.notes || "-"}</td>
              <td>{record.createdBy?.name}</td>
              {canManage ? (
                <td>
                  <div className="table-actions">
                    <button className="secondary-button" onClick={() => onEdit(record)} type="button">
                      Edit
                    </button>
                    <button className="danger-button" onClick={() => onDelete(record._id)} type="button">
                      Delete
                    </button>
                  </div>
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
