import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { available, eventIsOpen, formatDate, money } from '../components/EventCard';
import { Loading } from '../components/PageState';

export default function EventDetailsPage() {
  const { id } = useParams(); const { user } = useAuth(); const { events, loading } = useData();
  const event = events.find(item => item.id === Number(id));
  if (loading && !event) return <Loading />;
  if (!event) return <section className="section page"><h1>That event is unavailable.</h1><Link className="button" to="/events">Back to events</Link></section>;
  const open = eventIsOpen(event); const remaining = available(event);
  return <section className="detail-page"><Link className="back-link" to="/events">← All events</Link><div className="detail-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(10,43,33,.92), rgba(10,43,33,.24)), url(${event.image || 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1500&q=80'})` }}><div><p className="eyebrow">{event.category}</p><h1>{event.title}</h1><p>{formatDate(event.date)} · {event.time} · {event.venue}</p></div></div><div className="detail-layout"><article><h2>What to expect</h2><p className="description">{event.description}</p>{event.status === 'cancelled' && <p className="form-error">This event was cancelled: {event.cancelReason}</p>}<div className="detail-facts"><div><small>WHEN</small><b>{formatDate(event.date)}</b><span>{event.time}</span></div><div><small>WHERE</small><b>{event.venue}</b><span>Campus venue</span></div><div><small>HOSTED BY</small><b>{event.organizer}</b><span>Faculty organiser</span></div></div><section className="callout"><h3>Before you go</h3><p>Bring your campus ID. A booking can include up to four general-admission passes. All guests on the same booking enter together.</p></section></article><aside className="booking-panel"><span className={open ? 'status open' : 'status closed'}>{event.status === 'cancelled' ? 'Cancelled' : open ? 'Registration open' : 'Registration closed'}</span><h3>{money(event.price)} <small>per pass</small></h3><p>{remaining} of {event.seats} passes remaining</p>{user?.role === 'student' && open && remaining > 0 ? <Link className="button wide" to={`/events/${event.id}/book`}>Book your pass →</Link> : <p className="muted">{user?.role === 'faculty' ? 'Faculty accounts can manage events.' : remaining === 0 ? 'This event is fully booked.' : 'Registration is not available.'}</p>}</aside></div></section>;
}
