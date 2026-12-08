import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Loading } from '../components/PageState';
import { money } from '../components/EventCard';

export default function BookingPage() {
  const { id } = useParams(); const navigate = useNavigate(); const { user } = useAuth(); const { events, refresh, loading } = useData();
  const event = events.find(item => item.id === Number(id));
  const [values, setValues] = useState({ name: user?.name || '', phone: '', studentId: '', department: user?.department || '', year: '1st Year', quantity: 1, coupon: '' });
  const [quote, setQuote] = useState(null); const [error, setError] = useState(''); const [submitting, setSubmitting] = useState(false);
  function update(e) { setValues(current => ({ ...current, [e.target.name]: e.target.name === 'quantity' ? Number(e.target.value) : e.target.value })); }
  useEffect(() => { if (!event) return; api.post('/quote', { eventId: event.id, quantity: values.quantity, coupon: values.coupon }).then(({ data }) => { setQuote(data); setError(''); }).catch(failure => { setQuote(null); setError(failure.message); }); }, [event, values.quantity, values.coupon]);
  if (loading && !event) return <Loading />;
  if (!event) return <section className="section page"><h1>Event not found.</h1></section>;
  async function submit(e) { e.preventDefault(); setSubmitting(true); setError(''); try { await api.post('/tickets', { ...values, eventId: event.id, expectedTotal: quote?.total }); await refresh(); navigate('/tickets', { state: { booked: true } }); } catch (failure) { setError(failure.message); } finally { setSubmitting(false); } }
  return <section className="section page"><Link className="back-link" to={`/events/${event.id}`}>← Back to event</Link><div className="checkout-layout"><form className="form-card" onSubmit={submit}><p className="eyebrow">BOOK YOUR PASS</p><h1>Almost there.</h1><p className="lead">Enter the attendee details for this booking.</p><div className="form-grid"><label>Full name<input required name="name" value={values.name} onChange={update} /></label><label>Phone number<input required pattern="[0-9]{10}" name="phone" value={values.phone} onChange={update} /></label><label>Student ID<input required minLength="5" name="studentId" value={values.studentId} onChange={update} /></label><label>Department<input required name="department" value={values.department} onChange={update} /></label><label>Year<select name="year" value={values.year} onChange={update}>{['1st Year', '2nd Year', '3rd Year', '4th Year'].map(year => <option key={year}>{year}</option>)}</select></label><label>Number of passes<select name="quantity" value={values.quantity} onChange={update}>{[1, 2, 3, 4].map(number => <option key={number} value={number}>{number}</option>)}</select></label></div><label>Offer code <em>optional</em><input name="coupon" placeholder="Try CAMPUS10" value={values.coupon} onChange={update} /></label>{error && <p className="form-error">{error}</p>}<button className="button" disabled={!quote || submitting}>{submitting ? 'Confirming...' : `Confirm booking · ${quote ? money(quote.total) : ''}`}</button></form><aside className="order-summary"><small>YOUR EVENT</small><h2>{event.title}</h2><p>{event.date} · {event.time}<br />{event.venue}</p>{quote && <div className="summary-lines"><p><span>{quote.quantity} × {money(quote.unitPrice)}</span><b>{money(quote.subtotal)}</b></p>{quote.discount > 0 && <p><span>Campus offer</span><b>-{money(quote.discount)}</b></p>}<p className="total"><span>Total</span><b>{money(quote.total)}</b></p></div>}</aside></div></section>;
}
