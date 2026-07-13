import React from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import Experience from './components/Experience';
import Menu from './components/Menu';
import Laboratory from './components/Laboratory';
import Drinks from './components/Drinks';
import SocialProof from './components/SocialProof';
import Footer from './components/Footer';
import Cart from './components/Cart';
import './index.css';

function App() {
  return (
    <CartProvider>
      <div className="app-container">
        <Header />
        <main>
          <Hero />
          <Highlights />
          <Experience />
          <Menu />
          <Laboratory />
          <Drinks />
          <SocialProof />
        </main>
        <Footer />
        <Cart />
      </div>
    </CartProvider>
  );
}

export default App;
