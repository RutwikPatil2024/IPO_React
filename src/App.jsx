import IpoList from './features/ipo/IpoList.jsx';

function App() {
  return (
    <div>
      <header className="site-header">
        <div className="logo">Bluestock</div>
        <nav>
          <a href="#">Home</a>
          <a href="#" className="active">IPO</a>
          <a href="#">Brokers</a>
          <a href="#">Learn</a>
        </nav>
      </header>

      <main>
        <h1 className="page-title">Upcoming and Recent IPOs</h1>
        <p className="page-subtitle">Browse the latest IPOs listed on NSE and BSE.</p>
        <IpoList />
      </main>

      <footer className="site-footer">
        <p>&copy; 2026 Bluestock Fintech. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
