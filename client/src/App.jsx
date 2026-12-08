import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import { Loading } from './components/PageState';
import AuthPage from './pages/AuthPage';
import HomePage from './pages/HomePage';
import EventsPage from './pages/EventsPage';
import EventDetailsPage from './pages/EventDetailsPage';
import BookingPage from './pages/BookingPage';
import TicketsPage from './pages/TicketsPage';
import { EditEventPage, FacultyEventsPage, PostEventPage } from './pages/FacultyPages';

function Protected({ children, role }) {
  const { user, checkingSession } = useAuth(); const location = useLocation();
  if (checkingSession) return <Loading />;
  if (!user) return <Navigate to="/auth" replace state={{ from: location }} />;
  if (role && user.role !== role) return <Navigate to="/events" replace />;
  return children;
}

export default function App() {
  return <Routes><Route element={<Layout />}><Route index element={<HomePage />} /><Route path="auth" element={<AuthPage />} /><Route path="events" element={<Protected><EventsPage /></Protected>} /><Route path="events/:id" element={<Protected><EventDetailsPage /></Protected>} /><Route path="events/:id/book" element={<Protected role="student"><BookingPage /></Protected>} /><Route path="saved" element={<Protected role="student"><EventsPage savedOnly /></Protected>} /><Route path="tickets" element={<Protected role="student"><TicketsPage /></Protected>} /><Route path="faculty/post" element={<Protected role="faculty"><PostEventPage /></Protected>} /><Route path="faculty/events" element={<Protected role="faculty"><FacultyEventsPage /></Protected>} /><Route path="faculty/events/:id/edit" element={<Protected role="faculty"><EditEventPage /></Protected>} /><Route path="*" element={<Navigate to="/" replace />} /></Route></Routes>;
}
