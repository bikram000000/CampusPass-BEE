import { useMemo, useState } from 'react';
import { useData } from '../context/DataContext';
import EventCard, { available } from '../components/EventCard';
import { Empty, Loading } from '../components/PageState';

export default function EventsPage({ savedOnly = false }) {
  const { events, savedIds, loading, error } = useData();
  const [search, setSearch] = useState(''); const [category, setCategory] = useState('All'); const [sort, setSort] = useState('date');
  const visible = useMemo(() => events.filter(event => !savedOnly || savedIds.includes(event.id)).filter(event => category === 'All' || event.category === category).filter(event => `${event.title} ${event.venue} ${event.organizer}`.toLowerCase().includes(search.toLowerCase())).sort((a, b) => sort === 'price' ? a.price - b.price : sort === 'availability' ? available(b) - available(a) : `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)), [events, savedIds, savedOnly, search, category, sort]);
  if (loading && !events.length) return <Loading />;
  return <section className="section page"><p className="eyebrow">{savedOnly ? 'YOUR SHORTLIST' : 'DISCOVER'}</p><h1>{savedOnly ? 'Saved for later.' : 'Events worth leaving your room for.'}</h1><p className="lead">{savedOnly ? 'Your saved events stay tied to your account.' : 'Browse what is happening across your campus.'}</p>
    {error && <p className="form-error">{error}</p>}{!savedOnly && <div className="filters"><input placeholder="Search events, venues or organisers" value={search} onChange={event => setSearch(event.target.value)} /><select value={category} onChange={event => setCategory(event.target.value)}><option>All</option>{['Technical', 'Cultural', 'Sports', 'Workshops', 'Hackathons', 'Seminars'].map(item => <option key={item}>{item}</option>)}</select><select value={sort} onChange={event => setSort(event.target.value)}><option value="date">Soonest first</option><option value="price">Price: low to high</option><option value="availability">Most passes left</option></select></div>}
    {visible.length ? <div className="event-grid">{visible.map(event => <EventCard key={event.id} event={event} />)}</div> : <Empty title={savedOnly ? 'Nothing saved yet' : 'No matching events'} text={savedOnly ? 'Use Save on an event to keep it here.' : 'Try another search or category.'} />}
  </section>;
}
