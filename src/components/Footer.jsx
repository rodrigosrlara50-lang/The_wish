import React from 'react';
import { MapPin, Phone, Clock, Terminal, Globe, Gauge } from 'lucide-react';
import './Footer.css';

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const Footer = () => {
  return (
    <footer className="footer-panel">
      <div className="container">
        <div className="footer-header">
          <h2 className="logo glow-text-primary">THE WISH</h2>
          <div className="terminal-prompt">
            <Terminal size={14} color="#00f0ff" />
            <span>Painel de Controle Central_</span>
          </div>
        </div>

        <div className="footer-dashboard">
          {/* Location & Contact */}
          <div className="dashboard-module">
            <h4 className="module-title">Dados de Conexão</h4>
            <div className="module-item">
              <MapPin size={18} className="icon-accent" />
              <p>R. José Bruni, 700 - Itu Novo Centro<br/>Itu - SP, 13304-080</p>
            </div>
            <div className="module-item">
              <Phone size={18} className="icon-accent" />
              <p>(11) 94464-3852</p>
            </div>
          </div>

          {/* Operation Hours */}
          <div className="dashboard-module">
            <h4 className="module-title">Horário de Operação Systema</h4>
            <div className="module-item">
              <Clock size={18} className="icon-accent" />
              <div>
                <p className="hours-active"><strong>Terça a Domingo:</strong> A partir das 18:00</p>
                <p className="hours-offline"><strong>Segunda-feira:</strong> [SISTEMA OFFLINE / FECHADO]</p>
              </div>
            </div>
          </div>

          {/* Meter & Integration */}
          <div className="dashboard-module">
            <h4 className="module-title">Status da Matriz</h4>
            <div className="dashboard-meter">
              <Gauge size={24} className="icon-secondary" />
              <div className="meter-info">
                <span className="meter-label">Tempo Médio de Permanência</span>
                <span className="meter-value">45 min a 2h</span>
              </div>
            </div>
            
            <div className="integration-links">
              <a href="https://app.cardapioweb.com" target="_blank" rel="noreferrer" className="btn btn-outline btn-small">
                <Globe size={16} /> Sistema Antigo/Web
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-btn">
                <InstagramIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
