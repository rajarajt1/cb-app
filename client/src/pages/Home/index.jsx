import { Link } from 'react-router-dom';

import { APP_ROUTES } from '../../utils/constants';

const sections = [
  {
    title: 'For Business Owners',
    items: [
      'Business account signup/login',
      'Post campaign requirements',
      'Search creators by category and stats',
      'View creator profiles and previous work',
    ],
  },
  {
    title: 'For Creators',
    items: [
      'Create and manage your profile',
      'Add Instagram, YouTube, TikTok links',
      'Browse open campaigns',
      'Apply to campaigns with proposals',
    ],
  },
  {
    title: 'Core Platform',
    items: [
      'JWT auth with role-based access',
      'Direct messaging between creators and businesses',
      'Searchable creator directory',
    ],
  },
];

export default function HomePage() {
  return (
    <section className="panel hero-panel">
      <h1>Creators Bridge</h1>
      <p>
        Connect businesses with creators for campaigns, collaborations, and measurable brand promotions.
      </p>
      <div className="hero-actions">
        <Link to={APP_ROUTES.CAMPAIGN_LIST} className="btn-link">Browse Campaigns</Link>
        <Link to={APP_ROUTES.CREATOR_LIST} className="btn-link secondary">Explore Creators</Link>
      </div>

      <div className="feature-grid">
        {sections.map((section) => (
          <article key={section.title} className="feature-card">
            <h2>{section.title}</h2>
            <ul>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
