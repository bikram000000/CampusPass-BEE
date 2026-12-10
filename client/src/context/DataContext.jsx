import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api from '../api';
import { useAuth } from './AuthContext';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [savedIds, setSavedIds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const refresh = useCallback(async () => {
    if (!user) { setEvents([]); setTickets([]); setSavedIds([]); return; }
    setLoading(true);
    try {
      const [eventResponse, ticketResponse, wishlistResponse] = await Promise.all([api.get('/events'), api.get('/tickets'), api.get('/wishlist')]);
      setEvents(eventResponse.data); setTickets(ticketResponse.data); setSavedIds(wishlistResponse.data);
      setError('');
    } catch (failure) {
      setError(failure.message);
      throw failure;
    } finally { setLoading(false); }
  }, [user]);

  useEffect(() => { refresh().catch(() => {}); }, [refresh]);

  // async function toggleSaved(eventId) {
  //   if (savedIds.includes(eventId)) {
  //     await api.delete(`/wishlist/${eventId}`);
  //     setSavedIds(ids => ids.filter(id => id !== eventId));
  //   } else {
  //     await api.post(`/wishlist/${eventId}`);
  //     setSavedIds(ids => [...ids, eventId]);
  //   }
  // }


async function toggleSaved(eventId) {
  if (savedIds.includes(eventId)) {
    // Remove event from wishlist
    await api.delete(`/wishlist/${eventId}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    });

    setSavedIds(ids => ids.filter(id => id !== eventId));

  } else {
    // Add event to wishlist
    await api.post(`/wishlist/${eventId}`, {});

    setSavedIds(ids => [...ids, eventId]);
  }
}


  return <DataContext.Provider value={{ events, tickets, savedIds, loading, error, refresh, toggleSaved }}>{children}</DataContext.Provider>;
}

export function useData() {
  const value = useContext(DataContext);
  if (!value) throw new Error('useData must be used inside DataProvider.');
  return value;
}
