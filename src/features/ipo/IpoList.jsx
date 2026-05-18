import { useEffect, useState } from 'react';
import IpoCard from './IpoCard.jsx';
import { fetchAllIpos } from './ipoService.js';
import './IpoList.css';

function IpoList() {
  const [ipos, setIpos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchAllIpos()
      .then((data) => setIpos(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="status-message">Loading IPOs...</p>;
  }

  if (error) {
    return <p className="status-message">Could not load IPOs. Please try again later.</p>;
  }

  // Apply filter
  const visibleIpos = filter === 'all'
    ? ipos
    : ipos.filter((ipo) => ipo.status === filter);

  return (
    <div>
      <div className="filters">
        <button
          className={'filter-btn ' + (filter === 'all' ? 'active' : '')}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          className={'filter-btn ' + (filter === 'upcoming' ? 'active' : '')}
          onClick={() => setFilter('upcoming')}
        >
          Upcoming
        </button>
        <button
          className={'filter-btn ' + (filter === 'open' ? 'active' : '')}
          onClick={() => setFilter('open')}
        >
          Open
        </button>
        <button
          className={'filter-btn ' + (filter === 'closed' ? 'active' : '')}
          onClick={() => setFilter('closed')}
        >
          Closed
        </button>
      </div>

      {visibleIpos.length === 0 ? (
        <p className="status-message">No IPOs to show.</p>
      ) : (
        <section className="ipo-list">
          {visibleIpos.map((ipo) => (
            <IpoCard key={ipo.id} ipo={ipo} />
          ))}
        </section>
      )}
    </div>
  );
}

export default IpoList;
