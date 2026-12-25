import { STATUSES } from '../api.js';

export default function ApplicationList({ items, onEdit, onStatus, onDelete }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item._id} data-status={item.status}>
          <div>
            <strong>{item.role}</strong> at {item.company}
            <small>Applied {new Date(item.appliedOn).toLocaleDateString(undefined, { timeZone: 'UTC' })}</small>
            {item.notes && <p>{item.notes}</p>}
          </div>
          <div className="actions">
            <select aria-label={`Status for ${item.company}`} value={item.status}
              onChange={(e) => onStatus(item._id, e.target.value)}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <button className="quiet" onClick={() => onEdit(item)}>Edit</button>
            <button className="quiet" onClick={() => onDelete(item)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
