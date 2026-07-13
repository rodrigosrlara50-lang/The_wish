import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Play, Beer } from 'lucide-react';
import './Experience.css';

const Experience = () => {
  return (
    <section className="experience-section" id="experiencia">
      <div className="container experience-container">
        <div className="experience-content">
          <div className="section-header">
            <h2 className="section-title text-gradient">MUITO ALÉM DO DELIVERY</h2>
            <div className="section-line"></div>
          </div>
          
          <p className="experience-subtitle">
            Especialistas em hambúrguer artesanal. Um ambiente moderno no Itu Novo Centro esperando por você com chopp incrivelmente gelado.
          </p>

          <motion.div 
            className="rodizio-card"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="rodizio-glow"></div>
            <div className="rodizio-content glass-panel">
              <div className="rodizio-header">
                <Beer size={24} className="rodizio-icon" />
                <h3 className="rodizio-title">Rodízio de Hambúrguer</h3>
              </div>
              <p className="rodizio-text">
                O Verdadeiro Rodízio de Itu. Experimente nossas criações à vontade de <strong>terça a quinta-feira</strong>.
              </p>
              <button className="btn btn-outline rodizio-btn">Saber mais</button>
            </div>
          </motion.div>
        </div>

        <div className="experience-reels">
          <div className="reels-track">
            {/* Reel 1 */}
            <motion.div 
              className="reel-item"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="reel-video placeholder">
                <Play size={40} className="play-icon" />
                <span className="reel-label">Ambiente</span>
              </div>
            </motion.div>

            {/* Reel 2 */}
            <motion.div 
              className="reel-item"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="reel-video placeholder active-reel">
                <Play size={40} className="play-icon" />
                <span className="reel-label">Preparo</span>
              </div>
            </motion.div>

            {/* Reel 3 */}
            <motion.div 
              className="reel-item"
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="reel-video placeholder">
                <Play size={40} className="play-icon" />
                <span className="reel-label">Chopp Gelado</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
