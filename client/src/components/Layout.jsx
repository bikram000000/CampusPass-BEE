import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const linkClass = ({ isActive }) => isActive ? 'nav-link active' : 'nav-link';

export default function Layout() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  // async function leave() { await signOut(); navigate('/'); }
  async function leave() {
  try {
    await signOut();
    navigate('/', { replace: true });
  } catch (error) {
    alert('Logout failed: ' + error.message);
  }
}

  return <>
    <header className="topbar">
      <NavLink className="brand" to="/">CAMPUS<span>PASS</span></NavLink>
      <nav>
        <NavLink className={linkClass} to="/events">Discover</NavLink>
        {user?.role === 'student' && <><NavLink className={linkClass} to="/saved">Saved</NavLink><NavLink className={linkClass} to="/tickets">My passes</NavLink></>}
        {user?.role === 'faculty' && <><NavLink className={linkClass} to="/faculty/events">My events</NavLink><NavLink className={linkClass} to="/faculty/post">Post event</NavLink></>}
      </nav>
      {user ? <div className="user-menu"><span><b>{user.name}</b><small>{user.role}</small></span><button className="text-button" onClick={leave}>Log out</button></div> : <NavLink className="button button-small" to="/auth">Sign in</NavLink>}
    </header>
    <main><Outlet /></main>
    <footer><span>CAMPUS<span>PASS</span></span><p>University events, thoughtfully booked.</p></footer>
  </>;
}
