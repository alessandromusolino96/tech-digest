import { Link } from "react-router";

export function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container">
          <p className="hero__eyebrow">Frontend trends, ogni giorno</p>
          <h1>Tech Digest</h1>
          <p className="hero__subtitle">Dashboard React con feed RSS, filtri, tema e data fetching moderno.</p>
          <Link to="/feed" className="btn btn--primary">
            Vai al feed →
          </Link>
        </div>
      </section>
    </main>
  );
}
