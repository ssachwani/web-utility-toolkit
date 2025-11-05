import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import CaseConverter from './pages/CaseConverter';
import WordCounter from './pages/WordCounter';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/case-converter">Case Converter</Link>
            </li>
            <li>
              <Link to="/word-counter">Word Counter</Link>
            </li>
          </ul>
        </nav>

        <hr />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/case-converter" element={<CaseConverter />} />
          <Route path="/word-counter" element={<WordCounter />} />
        </Routes>
      </div>
    </Router>
  );
}

function Home() {
  return (
    <div>
      <h1>Web Utility Toolkit</h1>
      <p>Welcome to the Web Utility Toolkit! Please select a tool from the navigation above.</p>
    </div>
  );
}

export default App;
