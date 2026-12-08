import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import EventCard, { eventIsOpen } from '../components/EventCard';
import { Loading } from '../components/PageState';

export default function HomePage() {
  const { user } = useAuth();
  const { events, loading } = useData();
  if (user && loading && !events.length) return <Loading />;
  const featured = events.filter(eventIsOpen).slice(0, 3);
  return <>
    <section className="hero"><div><p className="eyebrow">CAMPUS EVENTS, REIMAGINED</p><h1>Make your next<br /><i>good memory.</i></h1><p>From big-stage cultural evenings to focused workshops, CampusPass makes your campus calendar feel like yours.</p><Link className="button" to={user ? '/events' : '/auth'}>{user ? 'Explore events' : 'Get started'} <span>→</span></Link></div><aside className="hero-note"><small>THIS MONTH</small><strong>{events.filter(eventIsOpen).length || '—'}</strong><span>events worth showing up for</span><hr /><p>Simple booking.<br />Real campus energy.</p></aside></section>
    <section className="section"><div className="section-heading"><div><p className="eyebrow">HAPPENING SOON</p><h2>Find your people.</h2></div><Link to={user ? '/events' : '/auth'}>View all events →</Link></div><div className="event-grid">{featured.map(event => <EventCard event={event} key={event.id} />)}</div>{user && !featured.length && <p className="muted">No upcoming events yet. Faculty can post the first one.</p>}</section>
    <section className="promise"><div><span>01</span><h3>Made for campus</h3><p>Every listing has a venue, schedule and organiser you can trust.</p></div><div><span>02</span><h3>Book with clarity</h3><p>Prices, capacity and group-passes are clear before you confirm.</p></div><div><span>03</span><h3>Keep it together</h3><p>Bookings and saved events stay with your CampusPass account.</p></div></section>
  </>;
}
