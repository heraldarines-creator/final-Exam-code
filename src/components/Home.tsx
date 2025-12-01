import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content container fade-in">
          <h2>WELCOME TO THE ONE & ONLY YOU AND ME SHOP.</h2>
          <p>Get big deals to enjoy shopping right here with your choice and favorites.</p>
          <div style={{ marginTop: 16 }}>
            <Link to="/products" className="cta">SHOP NOW</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
