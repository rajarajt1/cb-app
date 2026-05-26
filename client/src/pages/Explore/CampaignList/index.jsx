import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { campaignService } from '../../../services/campaignService';

export default function CampaignListPage() {
  const [filters, setFilters] = useState({ q: '', category: '', status: 'open' });
  const [campaigns, setCampaigns] = useState([]);
  const [error, setError] = useState('');

  const loadCampaigns = async () => {
    try {
      setError('');
      const data = await campaignService.list(filters);
      setCampaigns(data.campaigns || []);
    } catch (loadError) {
      setError(loadError.message);
    }
  };

  useEffect(() => {
    loadCampaigns();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="panel">
      <h1>Open Campaigns</h1>
      <div className="filter-grid">
        <input
          placeholder="Search campaign"
          value={filters.q}
          onChange={(event) => setFilters((prev) => ({ ...prev, q: event.target.value }))}
        />
        <input
          placeholder="Category"
          value={filters.category}
          onChange={(event) => setFilters((prev) => ({ ...prev, category: event.target.value }))}
        />
        <select
          value={filters.status}
          onChange={(event) => setFilters((prev) => ({ ...prev, status: event.target.value }))}
        >
          <option value="open">Open</option>
          <option value="closed">Closed</option>
        </select>
        <button type="button" onClick={loadCampaigns}>Search</button>
      </div>
      {error ? <p className="error-text">{error}</p> : null}
      <div className="card-grid">
        {campaigns.map((campaign) => (
          <article key={campaign.id} className="data-card">
            <h2>{campaign.title}</h2>
            <p>{campaign.description}</p>
            <p>Category: {campaign.category}</p>
            <p>Budget: ${campaign.budget}</p>
            <Link to={`/campaign/${campaign.id}`}>View Campaign</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
