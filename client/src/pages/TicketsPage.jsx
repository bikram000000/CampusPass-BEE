import { useLocation } from 'react-router-dom';
import api from '../api';
import { useData } from '../context/DataContext';
import { Empty, Loading } from '../components/PageState';
import { formatDate, money } from '../components/EventCard';

export default function TicketsPage() {
  const { tickets, loading, refresh } = useData(); const location = useLocation();
  async function cancel(ticketId) { if (!window.confirm('Cancel this registration?')) return; try { await api.delete(`/tickets/${ticketId}`); await refresh(); } catch (error) { window.alert(error.message); } }
  if (loading && !tickets.length) return <Loading />;
  return <section className="section page"><p className="eyebrow">MY PASSES</p><h1>Your campus calendar.</h1>{location.state?.booked && <p className="success-message">Your booking is confirmed. Your pass is below.</p>}{tickets.length ? <div className="ticket-list">{tickets.map(ticket => <article className={`ticket ${ticket.status}`} key={ticket.ticketId}><div className="ticket-top"><span>{ticket.status === 'active' ? 'CAMPUSPASS' : 'CANCELLED'}</span><strong>{ticket.ticketId}</strong></div><div className="ticket-body"><div><small>{ticket.status === 'active' ? 'ADMISSION PASS' : 'BOOKING HISTORY'}</small><h2>{ticket.eventTitle}</h2><p>{formatDate(ticket.date)} · {ticket.time}<br />{ticket.venue}</p><p>{ticket.quantity} pass{ticket.quantity > 1 ? 'es' : ''} · {money(ticket.total)}</p></div><div className="ticket-status"><b>{ticket.checkedIn ? 'Checked in' : ticket.status === 'active' ? 'Active' : 'Cancelled'}</b>{ticket.status === 'active' && !ticket.checkedIn && <button className="text-button danger" onClick={() => cancel(ticket.ticketId)}>Cancel registration</button>}</div></div></article>)}</div> : <Empty title="No bookings yet" text="Explore campus events and reserve a place when you find one." />}</section>;
}
