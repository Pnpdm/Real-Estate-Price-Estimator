import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const dashboardCards = [
  {
    key: 'price',
    title: 'Price prediction',
    highlight: '$874,000',
    summary: 'Estimated price for a mid-range urban property based on current demand.',
    details: [
      'Forecasted appreciation: +6.2% over the next 12 months.',
      'Suggested investment range: ₹70L - ₹95L.',
      'Top comparable area: Andheri East, Mumbai.',
    ],
  },
  {
    key: 'heat',
    title: 'Market heat',
    highlight: 'Hot zones are lighting up.',
    summary: 'Aggressive buyer activity in coastal and downtown neighborhoods.',
    details: [
      'Highest demand: premium 2-3 BHK apartments.',
      'Market pulse shows strong interest in Hyderabad and Pune.',
      'Inventory turnover is fastest in upcoming metro corridors.',
    ],
  },
  {
    key: 'portfolio',
    title: 'Portfolio outlook',
    highlight: '7.8% projected rental yield',
    summary: 'Projected rental yield of 7.8% across your saved properties.',
    details: [
      'Manage risk by balancing city and suburban assets.',
      'Rent growth is strongest in tech and educational hubs.',
      'Keep an eye on resale-ready units for quicker returns.',
    ],
  },
  {
    key: 'insights',
    title: 'View insights',
    highlight: 'Region pulse and price trends.',
    summary: 'Explore the latest market intelligence by region and price tier.',
    details: [
      'Emerging growth markets: Roorkee, Delhi NCR, Bengaluru.',
      'Price tiers with best value: ₹40L - ₹80L homes.',
      'Consumer confidence is highest for move-in ready properties.',
    ],
  },
];

const DashboardPage = () => {
  const [activeCard, setActiveCard] = useState('price');
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('propsense_user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('propsense_token');
    localStorage.removeItem('propsense_user');
    navigate('/login');
  };

  const goSearch = () => navigate('/search');
  const selectedCard = dashboardCards.find((card) => card.key === activeCard) || dashboardCards[0];

  return (
    <section className="dashboard-page">
      <div className="dashboard-hero">
        <div>
          <span className="eyebrow">Welcome back</span>
          <h1>Hi, {user.name || 'Investor'}.</h1>
          <p>From here, you can review market momentum, estimate property value, and manage your portfolio.</p>
        </div>
        <button className="button secondary" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-grid">
        {dashboardCards.map((card) => (
          <article
            key={card.key}
            className={`dashboard-card ${card.key === activeCard ? 'selected' : ''} ${card.key === 'price' ? 'highlight' : ''}`}
            onClick={() => setActiveCard(card.key)}
          >
            <h3>{card.title}</h3>
            <strong>{card.highlight}</strong>
            <p>{card.summary}</p>
          </article>
        ))}
      </div>

      <div className="dashboard-detail">
        <div className="detail-badge">Selected insight</div>
        <h2>{selectedCard.title}</h2>
        <p>{selectedCard.summary}</p>
        <ul>
          {selectedCard.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
        <button className="button primary" onClick={goSearch}>
          Explore matching properties
        </button>
      </div>

      <div className="dashboard-actions">
        <div className="action-card" onClick={goSearch}>
          <h3>Search apartments</h3>
          <p>Search by city, flat type, price, rooms, and square feet.</p>
        </div>
        <div className="action-card" onClick={() => setActiveCard('insights')}>
          <h3>View insights</h3>
          <p>Explore the latest market intelligence by region and price tier.</p>
        </div>
        <div className="action-card" onClick={goSearch}>
          <h3>Compare listings</h3>
          <p>Analyze competing homes in your target area and identify overvalued listings.</p>
        </div>
      </div>
    </section>
  );
};

export default DashboardPage;
