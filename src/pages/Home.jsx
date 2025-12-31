import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="landing-page">
      <section className="hero">
        <h1>Management<br />Redefined</h1>
        <p>
          Experience a new era of project management with our intuitive, 
          powerful, and beautifully designed platform.
        </p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/items" className="btn btn-primary">Get Started</Link>
          <Link to="/add" className="btn btn-secondary">Create New</Link>
        </div>
      </section>

      <section className="container" style={{ padding: '4rem 2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div className="card">
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🚀</div>
            <h3>Fast & Efficient</h3>
            <p className="text-muted">Built on the latest modern stack for lightning fast performance.</p>
          </div>
          <div className="card">
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🛡️</div>
            <h3>Secure by Design</h3>
            <p className="text-muted">Enterprise grade security to keep your data safe and sound.</p>
          </div>
          <div className="card">
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⚡</div>
            <h3>Real-time Updates</h3>
            <p className="text-muted">Stay in sync with your team with instant updates across devices.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
