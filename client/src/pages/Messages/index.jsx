import { useEffect, useState } from 'react';

import { messageService } from '../../services/messageService';

export default function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [form, setForm] = useState({ toUserId: '', text: '' });
  const [error, setError] = useState('');

  const loadMessages = async () => {
    try {
      setError('');
      const data = await messageService.list();
      setMessages(data.messages || []);
    } catch (loadError) {
      setError(loadError.message);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const send = async (event) => {
    event.preventDefault();
    setError('');

    try {
      await messageService.send(form);
      setForm({ toUserId: '', text: '' });
      await loadMessages();
    } catch (sendError) {
      setError(sendError.message);
    }
  };

  return (
    <section className="panel">
      <h1>Messages</h1>
      <form onSubmit={send} className="form-grid panel inset">
        <input
          placeholder="Recipient User ID (e.g. u_business_1)"
          value={form.toUserId}
          onChange={(event) => setForm((prev) => ({ ...prev, toUserId: event.target.value }))}
          required
        />
        <textarea
          rows={3}
          placeholder="Write your message"
          value={form.text}
          onChange={(event) => setForm((prev) => ({ ...prev, text: event.target.value }))}
          required
        />
        <button type="submit">Send Message</button>
      </form>
      {error ? <p className="error-text">{error}</p> : null}
      <div className="card-grid">
        {messages.map((message) => (
          <article key={message.id} className="data-card">
            <p>From: {message.fromUserId}</p>
            <p>To: {message.toUserId}</p>
            <p>{message.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
