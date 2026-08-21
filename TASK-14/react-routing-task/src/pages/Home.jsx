import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">

      <div className="hero-content">
        <p className="small-title">WELCOME TO TECHSTORE</p>

        <h1>
          Discover the latest
          <span> Smartphones</span>
        </h1>

        <p className="hero-text">
          Explore premium smartphones from the world's leading brands.
          Find the perfect device for your lifestyle.
        </p>

        <Link to="/products" className="primary-btn">
          Explore Products →
        </Link>
      </div>

      <div className="hero-card">
        <div className="phone-icon">📱</div>
        <h2>Premium Devices</h2>
        <p>Latest technology. Best performance.</p>
      </div>

    </section>
  );
}

export default Home;