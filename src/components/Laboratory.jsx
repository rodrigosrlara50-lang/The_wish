import React from 'react';
import { motion } from 'framer-motion';
import { Wrench, ChevronRight } from 'lucide-react';
import './Laboratory.css';

const Laboratory = () => {
  return (
    <section className="laboratory-section" id="monte-seu-lanche">
      <div className="container">
        <div className="lab-container glass-panel">
          <div className="lab-content">
            <div className="lab-badge">
              <Wrench size={16} /> Laboratório de Sabor
            </div>
            <h2 className="lab-title">Você é o Engenheiro Chefe</h2>
            <p className="lab-subtitle">
              Monte seu lanche do seu jeito. Escolha o pão, o blend perfeito, adicione queijos derretidos e complementos crocantes.
            </p>
            <div className="lab-price-box">
              <span className="lab-price-label">A partir de</span>
              <span className="lab-price-value text-gradient">R$ 36,90</span>
            </div>
            <button className="btn btn-primary lab-btn">
              Iniciar Configuração <ChevronRight size={20} />
            </button>
          </div>
          
          <div className="lab-visual">
            <motion.div 
              className="exploded-burger-container"
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            >
              <img src="/exploded_burger.png" alt="Exploded Burger 3D" className="exploded-img" />
              
              {/* Interactive Hotspots */}
              <div className="hotspot hotspot-bun" title="Escolha o Pão"></div>
              <div className="hotspot hotspot-cheese" title="Tipos de Queijo"></div>
              <div className="hotspot hotspot-meat" title="Blends Suculentos"></div>
              
              <div className="scan-line"></div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Laboratory;
