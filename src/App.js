import React from 'react';
import './App.css';

import Header from './layout/Header';
import Footer from './layout/Footer';
import Home from './pages/Home';
import BackToTop from './components/BackToTop';

function App() {
  return (
    <div className="App">
      <Header />
      <Home />
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
