import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, Percent, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Highlights.css';

const highlightItems = [
  {
    id: 1,
    title: "Combo Casal",
    badge: "Promoção",
    badgeIcon: <Percent size={14} />,
    description: "Dois hambúrgueres incríveis a sua escolha + 02 fritas crocantes + 02 refrigerantes Lata gelados para acompanhar.",
    price: "R$ 79,90",
    oldPrice: "R$ 109,90",
    discount: "-27%",
    image: "/burger_plate.png"
  },
  {
    id: 2,
    title: "Wish Box",
    badge: "NOVIDADE",
    badgeIcon: <Sparkles size={14} />,
    description: "São 6 mini burgers, onion rings, nuggets, batata cheddar com bacon e molhos especiais. Um verdadeiro banquete.",
    price: "R$ 129,90",
    oldPrice: "R$ 146,90",
    discount: "-12%",
    image: "/burger_plate.png"
  },
  {
    id: 3,
    title: "Smash Burguer Salad",
    badge: "MAIS PEDIDO",
    badgeIcon: <TrendingUp size={14} />,
    description: "Pão brioche fofinho e amanteigado, acompanhado de um smash burger suculento, cheddar, alface e tomate.",
    price: "R$ 27,90",
    oldPrice: null,
    discount: null,
    image: "/burger_plate.png"
  },
  {
    id: 4,
    title: "Burguer Mega Melt 3.0",
    badge: "MAIS PEDIDO",
    badgeIcon: <TrendingUp size={14} />,
    description: "Pão brioche macio, três smash burgers suculentos e três fatias de cheddar, finalizado com cheddar derretido e farofa de bacon.",
    price: "R$ 45,90",
    oldPrice: null,
    discount: null,
    image: "/burger_plate.png"
  }
];

const HighlightCard = ({ item, index }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      className="highlight-card glass-panel"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, rotateY: 5, rotateX: 5 }}
    >
      <div className="card-badge">
        {item.badgeIcon} {item.badge}
      </div>
      <div className="card-image-wrapper">
        <img src={item.image} alt={item.title} className="card-image" />
      </div>
      <div className="card-content">
        <h3 className="card-title glow-text-primary">{item.title}</h3>
        <p className="card-desc">
          <strong className="text-gradient">O lanche que você precisa ter!</strong><br/>
          {item.description}
        </p>
        <div className="card-price-row">
          <div className="price-container">
            {item.oldPrice && <span className="old-price">{item.oldPrice}</span>}
            <span className="current-price">{item.price}</span>
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            {item.discount && <span className="discount-tag">{item.discount}</span>}
            <button 
              className="btn btn-outline" 
              style={{ padding: '8px', border: '1px solid var(--color-secondary)', color: 'var(--color-secondary)' }}
              onClick={() => addToCart(item)}
            >
              <ShoppingCart size={18} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Highlights = () => {
  return (
    <section className="highlights" id="promocoes">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient">Destaques da Matriz</h2>
          <div className="section-line"></div>
        </div>

        <div className="highlights-grid">
          {highlightItems.map((item, index) => (
            <HighlightCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
