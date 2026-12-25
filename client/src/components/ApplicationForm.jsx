import { useState } from 'react';
import { STATUSES } from '../api.js';

const today = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD, local time

export default function ApplicationForm({ initial, onSave, onCancel }) {
  const blank = { company: '', role: '', status: 'Applied', appliedOn: today(), notes: '' };
  const [values, setValues] = useState(
    initial ? { ...initial, appliedOn: initial.appliedOn?.slice(0, 10) ?? '' } : blank
  );
  const [saving, setSaving] = useState(false);

  const bind = (name) => ({
    value: values[name],
    onChange: (e) => setValues({ ...values, [name]: e.target.value }),
  });

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    const saved = await onSave(values);
    setSaving(false);
    if (saved && !initial) setValues(blank);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{initial ? 'Edit application' : 'Add application'}</h2>
      <label>Company<input {...bind('company')} required maxLength={100} /></label>
      <label>Role<input {...bind('role')} required maxLength={100} /></label>
      <label>Status
        <select {...bind('status')}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
      </label>
      <label>Applied on<input type="date" {...bind('appliedOn')} required /></label>
      <label>Notes<textarea {...bind('notes')} maxLength={500} rows={3} /></label>
      <button disabled={saving}>{saving ? 'Saving…' : 'Save application'}</button>
      {initial && <button type="button" className="quiet" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
