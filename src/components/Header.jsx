import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled glass-panel' : ''}`}>
      <div className="container header-container">
        <div className="logo-container">
          <h1 className="logo glow-text-primary">THE WISH</h1>
        </div>
        
        <nav className={`nav ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#inicio" onClick={() => setMobileMenuOpen(false)}>Início</a>
          <a href="#promocoes" onClick={() => setMobileMenuOpen(false)}>Promoções</a>
          <a href="#pedidos" onClick={() => setMobileMenuOpen(false)}>Pedidos</a>
          <div className="mobile-cta">
            <button className="btn btn-primary" onClick={() => setMobileMenuOpen(false)}>Entrar / Cadastrar</button>
          </div>
        </nav>
        
        <div className="desktop-cta">
          <button className="btn btn-outline">Entrar / Cadastrar</button>
        </div>

        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X color="#bf00ff" /> : <Menu color="#bf00ff" />}
        </button>
      </div>
    </header>
  );
};

export default Header;
