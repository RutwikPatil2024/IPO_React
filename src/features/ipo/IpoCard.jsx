import './IpoCard.css';

function IpoCard({ ipo }) {
  const {
    company_name,
    price_band,
    open_date,
    close_date,
    lot_size,
    issue_size,
    listing_exchange,
    status
  } = ipo;

  // Defensive checks for missing fields
  const lot = lot_size || '-';
  const openD = open_date || '-';
  const closeD = close_date || '-';
  const exchange = listing_exchange || '-';

  return (
    <article className="ipo-card">
      <div className="card-header">
        <h3>{company_name}</h3>
        <span className={`badge badge-${status}`}>{status}</span>
      </div>
      <ul className="card-details">
        <li><span>Price Band:</span> Rs. {price_band.min} - {price_band.max}</li>
        <li><span>Open Date:</span> {openD}</li>
        <li><span>Close Date:</span> {closeD}</li>
        <li><span>Lot Size:</span> {lot}</li>
        <li><span>Issue Size:</span> {issue_size}</li>
        <li><span>Exchange:</span> {exchange}</li>
      </ul>
    </article>
  );
}

export default IpoCard;
