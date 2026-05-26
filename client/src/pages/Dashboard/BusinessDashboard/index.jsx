import { useEffect, useState } from 'react';

import { campaignService } from '../../../services/campaignService';

export default function BusinessDashboardPage() {
  const [form, setForm] = useState({ title: '', description: '', category: '', budget: '' });
  const [campaigns, setCampaigns] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadMine = async () => {
    try {
      setError('');
      const data = await campaignService.mine();
      setCampaigns(data.campaigns || []);
    } catch (loadError) {
      setError(loadError.message);
    }
  };

  useEffect(() => {
    loadMine();
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    try {
      await campaignService.create(form);
      setMessage('Campaign created.');
      setForm({ title: '', description: '', category: '', budget: '' });
      await loadMine();
    } catch (submitError) {
      setError(submitError.message);
    }
  };

  return (
    <section className="panel">
      <h1>Business Dashboard</h1>
      <form onSubmit={onSubmit} className="form-grid panel inset">
        <h2>Post Campaign</h2>
        <input
          placeholder="Campaign title"
          value={form.title}
          onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
          required
        />
        <textarea
          rows={4}
          placeholder="Describe your requirements"
          value={form.description}
          onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
          required
        />
        <input
          placeholder="Category"
          value={form.category}
          onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}
          required
        />
        <input
          placeholder="Budget"
          value={form.budget}
          onChange={(event) => setForm((prev) => ({ ...prev, budget: event.target.value }))}
          type="number"
        />
        <button type="submit">Create Campaign</button>
      </form>
      {message ? <p className="success-text">{message}</p> : null}
      {error ? <p className="error-text">{error}</p> : null}
      <div className="card-grid">
        {campaigns.map((campaign) => (
          <article key={campaign.id} className="data-card">
            <h2>{campaign.title}</h2>
            <p>{campaign.description}</p>
            <p>Category: {campaign.category}</p>
            <p>Budget: ${campaign.budget}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
