import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { applicationService } from '../../../services/applicationService';
import { campaignService } from '../../../services/campaignService';

function getUser() {
  try {
    const value = localStorage.getItem('cb_user');
    return value ? JSON.parse(value) : null;
  } catch (_error) {
    return null;
  }
}

export default function CampaignDetailsPage() {
  const { id } = useParams();
  const user = getUser();

  const [campaign, setCampaign] = useState(null);
  const [proposal, setProposal] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const data = await campaignService.getById(id);
        setCampaign(data.campaign);
      } catch (loadError) {
        setError(loadError.message);
      }
    };

    load();
  }, [id]);

  const apply = async (event) => {
    event.preventDefault();
    setStatus('');
    setError('');

    try {
      await applicationService.apply({ campaignId: id, proposal });
      setStatus('Application submitted successfully.');
      setProposal('');
    } catch (applyError) {
      setError(applyError.message);
    }
  };

  if (error && !campaign) return <section className="panel"><p className="error-text">{error}</p></section>;
  if (!campaign) return <section className="panel"><p>Loading campaign...</p></section>;

  return (
    <section className="panel">
      <h1>{campaign.title}</h1>
      <p>{campaign.description}</p>
      <div className="card-grid">
        <article className="data-card"><h2>Category</h2><p>{campaign.category}</p></article>
        <article className="data-card"><h2>Budget</h2><p>${campaign.budget}</p></article>
        <article className="data-card"><h2>Status</h2><p>{campaign.status}</p></article>
      </div>

      {user?.role === 'creator' ? (
        <form onSubmit={apply} className="form-grid panel inset">
          <h2>Apply to This Campaign</h2>
          <textarea
            placeholder="Write your proposal..."
            value={proposal}
            onChange={(event) => setProposal(event.target.value)}
            rows={5}
            required
          />
          <button type="submit">Submit Application</button>
          {status ? <p className="success-text">{status}</p> : null}
          {error ? <p className="error-text">{error}</p> : null}
        </form>
      ) : (
        <p className="helper">Log in as a creator to apply.</p>
      )}
    </section>
  );
}
