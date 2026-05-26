import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { creatorService } from '../../../services/creatorService';

export default function CreatorListPage() {
  const [filters, setFilters] = useState({ q: '', category: '', audienceMin: '', engagementMin: '' });
  const [creators, setCreators] = useState([]);
  const [error, setError] = useState('');

  const loadCreators = async () => {
    try {
      setError('');
      const data = await creatorService.list(filters);
      setCreators(data.creators || []);
    } catch (loadError) {
      setError(loadError.message);
    }
  };

  useEffect(() => {
    loadCreators();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="panel">
      <h1>Creator Directory</h1>
      <div className="filter-grid">
        <input
          placeholder="Search name or niche"
          value={filters.q}
          onChange={(event) => setFilters((prev) => ({ ...prev, q: event.target.value }))}
        />
        <input
          placeholder="Category (e.g. Lifestyle)"
          value={filters.category}
          onChange={(event) => setFilters((prev) => ({ ...prev, category: event.target.value }))}
        />
        <input
          placeholder="Min audience"
          value={filters.audienceMin}
          onChange={(event) => setFilters((prev) => ({ ...prev, audienceMin: event.target.value }))}
        />
        <input
          placeholder="Min engagement %"
          value={filters.engagementMin}
          onChange={(event) => setFilters((prev) => ({ ...prev, engagementMin: event.target.value }))}
        />
        <button type="button" onClick={loadCreators}>Search</button>
      </div>
      {error ? <p className="error-text">{error}</p> : null}
      <div className="card-grid">
        {creators.map((creator) => (
          <article key={creator.id} className="data-card">
            <h2>{creator.fullName}</h2>
            <p>{creator.niche}</p>
            <p>Audience: {creator.audienceSize.toLocaleString()}</p>
            <p>Engagement: {creator.engagementRate}%</p>
            <Link to={`/creator/${creator.id}`}>View Profile</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
