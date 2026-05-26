import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { creatorService } from '../../../services/creatorService';

export default function CreatorDetailsPage() {
  const { id } = useParams();
  const [creator, setCreator] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await creatorService.getById(id);
        setCreator(data.creator);
      } catch (loadError) {
        setError(loadError.message);
      }
    };

    load();
  }, [id]);

  if (error) return <section className="panel"><p className="error-text">{error}</p></section>;
  if (!creator) return <section className="panel"><p>Loading profile...</p></section>;

  return (
    <section className="panel">
      <h1>{creator.fullName}</h1>
      <p>{creator.bio || 'No bio yet.'}</p>
      <div className="card-grid">
        <article className="data-card"><h2>Niche</h2><p>{creator.niche}</p></article>
        <article className="data-card"><h2>Audience</h2><p>{creator.audienceSize.toLocaleString()}</p></article>
        <article className="data-card"><h2>Engagement</h2><p>{creator.engagementRate}%</p></article>
      </div>
      <article className="panel inset">
        <h2>Social Links</h2>
        <p>Instagram: {creator.socialLinks?.instagram || 'N/A'}</p>
        <p>YouTube: {creator.socialLinks?.youtube || 'N/A'}</p>
        <p>TikTok: {creator.socialLinks?.tiktok || 'N/A'}</p>
      </article>
    </section>
  );
}
