import React from 'react';
import { motion } from 'framer-motion';
import { Star, Terminal, Activity } from 'lucide-react';
import './SocialProof.css';

const reviews = [
  {
    id: 1,
    user: "Usuário Verificado",
    text: "Top demais entrega rápida e estava uma delícia 😋 que Deus abençoe sempre vcs 🙏",
    rating: 5
  },
  {
    id: 2,
    user: "Usuário Verificado",
    text: "Combo maravilhoso, adoramos com certeza compraremos outras vezes..",
    rating: 5
  }
];

const SocialProof = () => {
  return (
    <section className="social-proof-section" id="feedbacks">
      <div className="container">
        <div className="social-header">
          <div className="terminal-badge">
            <Terminal size={14} /> Log de Transmissões
          </div>
          <h2 className="section-title text-gradient">Feedbacks de Usuários Verificados</h2>
        </div>

        <div className="metrics-dashboard">
          <div className="metric-box glass-panel">
            <div className="metric-stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={28} className="star-icon glow-secondary" fill="var(--color-secondary)" />
              ))}
            </div>
            <div className="metric-value">5.0 / 5.0</div>
            <div className="metric-label">Classificação Máxima</div>
          </div>

          <div className="metric-box glass-panel">
            <div className="metric-icon">
              <Activity size={28} className="icon-accent" />
            </div>
            <div className="metric-value">R$ 40 – R$ 60</div>
            <div className="metric-label">Ticket Médio Estimado</div>
          </div>
        </div>

        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <motion.div 
              key={review.id}
              className="review-card glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="review-stars">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="var(--color-secondary)" color="var(--color-secondary)" />
                ))}
              </div>
              <p className="review-text">"{review.text}"</p>
              <div className="review-user">
                <div className="user-avatar"></div>
                <span className="user-name">{review.user}</span>
                <span className="verified-badge">✓</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
