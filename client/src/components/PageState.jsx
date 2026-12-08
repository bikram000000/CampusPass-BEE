export function Loading({ label = 'Loading CampusPass...' }) { return <div className="page-state"><div className="spinner" /><p>{label}</p></div>; }
export function Empty({ title, text, action }) { return <div className="empty-state"><h2>{title}</h2><p>{text}</p>{action}</div>; }
