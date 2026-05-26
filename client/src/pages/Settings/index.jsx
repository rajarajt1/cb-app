export default function SettingsPage() {
  const rawUser = localStorage.getItem('cb_user');
  const user = rawUser ? JSON.parse(rawUser) : null;

  return (
    <section className="panel">
      <h1>Settings</h1>
      {!user ? <p>No active session.</p> : null}
      {user ? (
        <article className="panel inset">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
        </article>
      ) : null}
    </section>
  );
}
