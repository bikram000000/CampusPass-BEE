import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api';
import EventCard from '../components/EventCard';
import EventForm from '../components/EventForm';
import { Empty, Loading } from '../components/PageState';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

function formData(values, poster) { const data = new FormData(); Object.entries(values).forEach(([key, value]) => data.append(key, value)); if (poster) data.append('poster', poster); return data; }

export function PostEventPage() {
  const { refresh } = useData(); const navigate = useNavigate();
  async function create(values, poster) { await api.post('/events', formData(values, poster)); await refresh(); navigate('/faculty/events'); }
  return <section className="section page narrow"><p className="eyebrow">FACULTY DASHBOARD</p><h1>Post an event.</h1><p className="lead">Make it easy for students to show up.</p><EventForm submitLabel="Publish event" onSubmit={create} /></section>;
}

export function FacultyEventsPage() {
  const { user } = useAuth(); const { events, loading, refresh } = useData();
  const mine = events.filter(event => event.ownerEmail === user.email);
  async function remove(id) { if (!window.confirm('Delete this event? Events with active bookings cannot be deleted.')) return; try { await api.delete(`/events/${id}`); await refresh(); } catch (error) { window.alert(error.message); } }
  async function cancel(id) { const reason = window.prompt('Why is this event being cancelled?'); if (!reason) return; try { await api.post(`/events/${id}/cancel`, { reason }); await refresh(); } catch (error) { window.alert(error.message); } }
  if (loading && !events.length) return <Loading />;
  return <section className="section page"><div className="section-heading"><div><p className="eyebrow">FACULTY DASHBOARD</p><h1>My events.</h1></div><Link className="button" to="/faculty/post">Post an event</Link></div><div className="stats"><div><small>MY EVENTS</small><b>{mine.length}</b></div><div><small>PASSES BOOKED</small><b>{mine.reduce((sum, event) => sum + event.booked, 0)}</b></div><div><small>UPCOMING</small><b>{mine.filter(event => event.status === 'active').length}</b></div></div>{mine.length ? <div className="event-grid faculty-grid">{mine.map(event => <div key={event.id} className="faculty-event"><EventCard event={event} /><div className="faculty-actions"><Link className="button button-small button-quiet" to={`/faculty/events/${event.id}/edit`}>Edit</Link><button className="text-button" onClick={() => cancel(event.id)}>Cancel event</button><button className="text-button danger" onClick={() => remove(event.id)}>Delete</button></div></div>)}</div> : <Empty title="No events posted" text="Create your first campus event when you are ready." action={<Link className="button" to="/faculty/post">Post an event</Link>} />}</section>;
}

export function EditEventPage() {
  const { id } = useParams(); const { events, loading, refresh } = useData(); const navigate = useNavigate(); const event = events.find(item => item.id === Number(id));
  if (loading && !event) return <Loading />;
  if (!event) return <section className="section page"><h1>Event not found.</h1></section>;
  async function save(values, poster) { await api.put(`/events/${event.id}`, formData(values, poster)); await refresh(); navigate('/faculty/events'); }
  return <section className="section page narrow"><Link className="back-link" to="/faculty/events">← My events</Link><p className="eyebrow">FACULTY DASHBOARD</p><h1>Edit event.</h1><EventForm initialEvent={event} submitLabel="Save changes" onSubmit={save} /></section>;
}
