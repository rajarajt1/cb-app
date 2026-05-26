import { useEffect, useState } from 'react';

import { applicationService } from '../../../services/applicationService';
import { creatorService } from '../../../services/creatorService';

export default function CreatorDashboardPage() {
  const [profile, setProfile] = useState({
    fullName: '',
    niche: '',
    audienceSize: 0,
    engagementRate: 0,
    bio: '',
    instagram: '',
    youtube: '',
    tiktok: '',
    pastWork: '',
  });
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [profileData, applicationsData] = await Promise.all([
          creatorService.getMine(),
          applicationService.mine(),
        ]);

        const creator = profileData.creator;
        setProfile({
          fullName: creator.fullName || '',
          niche: creator.niche || '',
          audienceSize: creator.audienceSize || 0,
          engagementRate: creator.engagementRate || 0,
          bio: creator.bio || '',
          instagram: creator.socialLinks?.instagram || '',
          youtube: creator.socialLinks?.youtube || '',
          tiktok: creator.socialLinks?.tiktok || '',
          pastWork: (creator.pastWork || []).join(', '),
        });
        setApplications(applicationsData.applications || []);
      } catch (loadError) {
        setError(loadError.message);
      }
    };

    load();
  }, []);

  const saveProfile = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    try {
      await creatorService.updateMine({
        fullName: profile.fullName,
        niche: profile.niche,
        audienceSize: Number(profile.audienceSize),
        engagementRate: Number(profile.engagementRate),
        bio: profile.bio,
        socialLinks: {
          instagram: profile.instagram,
          youtube: profile.youtube,
          tiktok: profile.tiktok,
        },
        pastWork: profile.pastWork
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
      });
      setMessage('Profile updated.');
    } catch (saveError) {
      setError(saveError.message);
    }
  };

  return (
    <section className="panel">
      <h1>Creator Dashboard</h1>
      <form onSubmit={saveProfile} className="form-grid panel inset">
        <h2>Edit Profile</h2>
        <input placeholder="Full name" value={profile.fullName} onChange={(event) => setProfile((prev) => ({ ...prev, fullName: event.target.value }))} />
        <input placeholder="Niche" value={profile.niche} onChange={(event) => setProfile((prev) => ({ ...prev, niche: event.target.value }))} />
        <input placeholder="Audience size" type="number" value={profile.audienceSize} onChange={(event) => setProfile((prev) => ({ ...prev, audienceSize: event.target.value }))} />
        <input placeholder="Engagement rate" type="number" step="0.1" value={profile.engagementRate} onChange={(event) => setProfile((prev) => ({ ...prev, engagementRate: event.target.value }))} />
        <textarea rows={3} placeholder="Bio" value={profile.bio} onChange={(event) => setProfile((prev) => ({ ...prev, bio: event.target.value }))} />
        <input placeholder="Instagram link" value={profile.instagram} onChange={(event) => setProfile((prev) => ({ ...prev, instagram: event.target.value }))} />
        <input placeholder="YouTube link" value={profile.youtube} onChange={(event) => setProfile((prev) => ({ ...prev, youtube: event.target.value }))} />
        <input placeholder="TikTok link" value={profile.tiktok} onChange={(event) => setProfile((prev) => ({ ...prev, tiktok: event.target.value }))} />
        <input placeholder="Past work (comma separated)" value={profile.pastWork} onChange={(event) => setProfile((prev) => ({ ...prev, pastWork: event.target.value }))} />
        <button type="submit">Save Profile</button>
      </form>

      {message ? <p className="success-text">{message}</p> : null}
      {error ? <p className="error-text">{error}</p> : null}

      <section className="panel inset">
        <h2>My Applications</h2>
        {applications.length === 0 ? <p>No applications yet.</p> : null}
        <div className="card-grid">
          {applications.map((application) => (
            <article key={application.id} className="data-card">
              <p>Campaign: {application.campaignId}</p>
              <p>Status: {application.status}</p>
              <p>Proposal: {application.proposal}</p>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
