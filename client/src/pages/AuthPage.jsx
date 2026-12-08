import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const blank = { name: '', email: '', password: '', department: '', role: 'student', facultyCode: '' };

export default function AuthPage() {
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mode, setMode] = useState('login');
  const [values, setValues] = useState(blank);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  function update(event) { setValues(current => ({ ...current, [event.target.name]: event.target.value })); }
  async function submit(event) {
    event.preventDefault(); setError(''); setSending(true);
    try {
      const user = mode === 'login' ? await signIn({ email: values.email, password: values.password, role: values.role }) : await signUp(values);
      navigate(location.state?.from?.pathname || (user.role === 'faculty' ? '/faculty/events' : '/events'));
    } catch (failure) { setError(failure.message); } finally { setSending(false); }
  }

  return <section className="auth-shell">
    <div className="auth-intro"><p className="eyebrow">CAMPUS COMMUNITY</p><h1>One pass to campus life.</h1><p>Discover events, reserve your place, and arrive ready.</p><div className="intro-points"><span>✦ Curated events</span><span>✦ Instant bookings</span><span>✦ Faculty control</span></div></div>
    <div className="auth-card">
      <div className="auth-tabs"><button className={mode === 'login' ? 'selected' : ''} onClick={() => setMode('login')}>Sign in</button><button className={mode === 'signup' ? 'selected' : ''} onClick={() => setMode('signup')}>Create account</button></div>
      <h2>{mode === 'login' ? 'Welcome back' : 'Create your CampusPass'}</h2><p className="muted">Choose your account role carefully.</p>
      <form onSubmit={submit}>
        {mode === 'signup' && <><label>Full name<input required minLength="2" name="name" value={values.name} onChange={update} /></label><label>Course / department<input required name="department" value={values.department} onChange={update} /></label></>}
        <label>Email address<input required type="email" name="email" value={values.email} onChange={update} /></label>
        <label>Password<input required minLength="6" type="password" name="password" value={values.password} onChange={update} /></label>
        <fieldset><legend>Account role</legend><label className="radio"><input checked={values.role === 'student'} onChange={update} type="radio" name="role" value="student" /> Student</label><label className="radio"><input checked={values.role === 'faculty'} onChange={update} type="radio" name="role" value="faculty" /> Faculty</label></fieldset>
        {mode === 'signup' && values.role === 'faculty' && <label>Faculty invitation code<input required name="facultyCode" value={values.facultyCode} onChange={update} /></label>}
        {error && <p className="form-error">{error}</p>}<button disabled={sending} className="button wide">{sending ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}</button>
      </form>
      <p className="switch-copy">{mode === 'login' ? 'New here?' : 'Already registered?'} <button className="inline-button" onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }}>{mode === 'login' ? 'Create an account' : 'Sign in'}</button></p>
    </div>
  </section>;
}
