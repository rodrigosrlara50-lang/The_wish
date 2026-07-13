import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, ChevronDown } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('cardapio');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="inicio">
      <div className="hero-bg" style={{ backgroundImage: 'url(/futuristic_bg.png)' }}></div>
      <div className="hero-overlay"></div>

      <div className="container hero-container">
        <div className="hero-content">
          <motion.div 
            className="status-badge glass-panel"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="status-closed">[STATUS: FECHADO]</span>
            <span className="status-divider">•</span>
            <span className="status-info"><Clock size={14}/> Abrimos amanhã às 18h00</span>
            <span className="status-divider">•</span>
            <span className="status-info"><MapPin size={14}/> ITU - SP</span>
          </motion.div>

          <motion.h1 
            className="hero-title"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            REALIZE SEU DESEJO.<br/>
            <span className="text-gradient">O HAMBÚRGUER DO FUTURO CHEGOU.</span>
          </motion.h1>

          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            Não é apenas comida, é o lanche que você precisa ter!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <button className="btn btn-primary hero-cta" onClick={scrollToMenu}>
              Explorar Cardápio Intelectual <ChevronDown size={20} />
            </button>
          </motion.div>
        </div>

        <motion.div 
          className="hero-image-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <motion.img 
            src="/burger_hero.png" 
            alt="The Wish Burger" 
            className="hero-burger"
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          />
          <div className="burger-shadow"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
