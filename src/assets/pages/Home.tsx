import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="menu-container">
      <h1>Numerical Methods Calculator</h1>
      <div className="button-group">
        <Link to="/newton">
          <button>Newton-Raphson</button>
        </Link>
        <Link to="/euler">
          <button>Euler Mejorado</button>
        </Link>
        <Link to="/runge-kutta">
          <button>Runge-Kutta</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;