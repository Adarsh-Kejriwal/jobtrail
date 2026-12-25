import { useCallback, useEffect, useState } from 'react';
import { api, STATUSES } from './api.js';
import ApplicationForm from './components/ApplicationForm.jsx';
import ApplicationList from './components/ApplicationList.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({ q: '', status: '' });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0);
  const reload = useCallback(() => setVersion((v) => v + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        setItems(await api.list(filters, controller.signal));
        setError('');
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message);
      }
      if (!controller.signal.aborted) setLoading(false);
    }, 250); // debounce typing
    return () => { clearTimeout(timer); controller.abort(); };
  }, [filters, version]);

  // Runs a change, refreshes the list, and reports whether it worked.
  async function run(action) {
    try {
      await action();
      setError('');
      reload();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  }

  async function save(values) {
    const saved = await run(() => (editing ? api.update(editing._id, values) : api.create(values)));
    if (saved) setEditing(null);
    return saved;
  }

  function remove(item) {
    if (!window.confirm(`Delete the ${item.company} application?`)) return;
    if (editing?._id === item._id) setEditing(null);
    run(() => api.remove(item._id));
  }

  return (
    <main>
      <header><h1>JobTrail</h1><p>Keep track of every job you apply for.</p></header>
      {error && <p className="error" role="alert">{error}</p>}
      <ApplicationForm key={editing?._id ?? 'new'} initial={editing} onSave={save} onCancel={() => setEditing(null)} />
      <section>
        <div className="filters">
          <input type="search" aria-label="Search" placeholder="Search company or role"
            value={filters.q} onChange={(e) => setFilters({ ...filters, q: e.target.value })} />
          <select aria-label="Filter by status" value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
            <option value="">All statuses</option>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        {loading ? <p>Loading applications…</p> : items.length === 0 ? (
          <p>{filters.q || filters.status ? 'No applications match these filters.' : 'No applications yet. Add your first one with the form.'}</p>
        ) : (
          <ApplicationList items={items} onEdit={setEditing} onDelete={remove}
            onStatus={(id, status) => run(() => api.update(id, { status }))} />
        )}
      </section>
    </main>
  );
}
