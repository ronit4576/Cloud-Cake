import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';
import Gallery from './components/Gallery';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-100">
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <About />
              <Products />
              <FAQ />
              <Contact />
              <Chatbot />
            </>
          } />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;