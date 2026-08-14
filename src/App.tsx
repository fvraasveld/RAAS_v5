import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/common/ThemeContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import DomainPage from './pages/DomainPage';
import About from './pages/About';
import Coach from './pages/Coach';
import './styles/global.css';

const WithFooter: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <>{children}<Footer /></>
);

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<WithFooter><Home /></WithFooter>} />
          <Route path="/domain/:key" element={<WithFooter><DomainPage /></WithFooter>} />
          <Route path="/about" element={<WithFooter><About /></WithFooter>} />
          <Route path="/coach" element={<Coach />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
