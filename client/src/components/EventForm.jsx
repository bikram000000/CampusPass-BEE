import { useState } from 'react';

const categories = ['Technical', 'Cultural', 'Sports', 'Workshops', 'Hackathons', 'Seminars'];

export default function EventForm({ initialEvent, onSubmit, submitLabel }) {
  const item = initialEvent || {};
  const [values, setValues] = useState({ title: item.title || '', category: item.category || 'Technical', date: item.date || '', time: item.time || '', venue: item.venue || '', seats: item.seats || '', price: item.price ?? 0, description: item.description || '' });
  const [poster, setPoster] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  function update(event) { setValues(current => ({ ...current, [event.target.name]: event.target.value })); }
  async function submit(event) {
    event.preventDefault(); setError(''); setSaving(true);
    try { await onSubmit({ ...values, seats: Number(values.seats), price: Number(values.price) }, poster); }
    catch (failure) { setError(failure.message); } finally { setSaving(false); }
  }

  return <form className="event-form" onSubmit={submit}>
    <div className="form-grid">
      <label>Event title<input required minLength="3" name="title" value={values.title} onChange={update} /></label>
      <label>Category<select name="category" value={values.category} onChange={update}>{categories.map(category => <option key={category}>{category}</option>)}</select></label>
      <label>Date<input required type="date" name="date" value={values.date} onChange={update} /></label>
      <label>Time<input required type="time" name="time" value={values.time} onChange={update} /></label>
      <label>Venue<input required minLength="2" name="venue" value={values.venue} onChange={update} /></label>
      <label>Passes<input required type="number" min="1" name="seats" value={values.seats} onChange={update} /></label>
      <label>Entry fee<input required type="number" min="0" name="price" value={values.price} onChange={update} /></label>
      <label>Poster <em>optional</em><input accept="image/jpeg,image/png,image/webp" type="file" onChange={event => setPoster(event.target.files[0] || null)} /><small>JPEG, PNG or WebP · up to 5 MB</small></label>
    </div>
    <label>Description<textarea required minLength="10" name="description" rows="6" value={values.description} onChange={update} /></label>
    {initialEvent?.image && <img className="poster-preview" src={initialEvent.image} alt="Current event poster" />}
    {error && <p className="form-error">{error}</p>}
    <button disabled={saving} className="button" type="submit">{saving ? 'Saving...' : submitLabel}</button>
  </form>;
}
