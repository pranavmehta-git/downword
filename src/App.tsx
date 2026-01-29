import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Overview from './pages/Overview';
import Explore from './pages/Explore';
import Compare from './pages/Compare';
import Methodology from './pages/Methodology';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/methodology" element={<Methodology />} />
          </Routes>
        </main>
        <footer className="app-footer">
          <p>
            The Crossword Gini Coefficient — Measuring cultural concentration in NYT crossword fill
          </p>
          <p className="footer-note">
            Built with React, D3, and a love for crosswords
          </p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
