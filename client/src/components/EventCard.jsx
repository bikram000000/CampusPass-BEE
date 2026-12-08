import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';

const fallback = 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80';

export function eventIsOpen(event) { return event.status !== 'cancelled' && new Date(`${event.date}T${event.time}`) > new Date(); }
export function available(event) { return Math.max(0, event.seats - event.booked); }
export function formatDate(date) { return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${date}T12:00:00`)); }
export function money(value) { return Number(value) === 0 ? 'Free' : `₹${Number(value).toLocaleString('en-IN')}`; }

export default function EventCard({ event, compact = false }) {
  const { user } = useAuth();
  const { savedIds, toggleSaved } = useData();
  const isSaved = savedIds.includes(event.id);
  const open = eventIsOpen(event);
  const seats = available(event);

  return <article className={`event-card ${compact ? 'compact' : ''}`}>
    <img src={event.image || fallback} alt="" className="event-image" />
    <div className="event-card-content">
      <div className="event-meta"><span>{event.category}</span><span className={open ? 'status open' : 'status closed'}>{event.status === 'cancelled' ? 'Cancelled' : open ? 'Open' : 'Closed'}</span></div>
      <h3>{event.title}</h3>
      <p className="muted">{formatDate(event.date)} · {event.time}</p>
      <p className="muted">{event.venue}</p>
      {!compact && <div className="card-bottom"><b>{money(event.price)}</b><small>{seats} passes left</small></div>}
      <div className="card-actions"><Link className="button button-quiet" to={`/events/${event.id}`}>View event</Link>
        {user?.role === 'student' && <button className="save-button" onClick={() => toggleSaved(event.id)} aria-label="Save event">{isSaved ? '♥ Saved' : '♡ Save'}</button>}
      </div>
    </div>
  </article>;
}
