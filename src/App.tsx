import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './assets/pages/Home';
import NewtonRaphson from './assets/pages/NewtonRaphson';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/newton" element={<NewtonRaphson />} />
      </Routes>
    </Router>
  );
}

export default App;