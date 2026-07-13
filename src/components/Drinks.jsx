import React from 'react';
import { motion } from 'framer-motion';
import { Droplet } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Drinks.css';

const drinksData = [
  {
    id: 501, // Matched with Menu IDs
    title: "Milk Shake Nutella",
    price: "R$ 29,90",
    desc: "Cremoso e irresistível, é uma verdadeira explosão de sabor que vai alegrar seu dia.",
    color: "#bf00ff", // Purple
    image: "/burger_plate.png"
  },
  {
    id: 601, // Matched with Menu IDs
    title: "Bluebarry Limonade",
    price: "R$ 12,00",
    desc: "Refrescante, cítrica e visualmente deslumbrante.",
    color: "#00f0ff", // Cyan
    image: "/burger_plate.png"
  }
];

const Drinks = () => {
  const { addToCart } = useCart();

  return (
    <section className="drinks-section" id="bebidas">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient">Combustível Líquido</h2>
          <div className="section-line"></div>
        </div>

        <div className="drinks-grid">
          {drinksData.map((drink, index) => (
            <motion.div 
              key={drink.id}
              className="drink-card glass-panel"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              style={{ '--drink-color': drink.color }}
            >
              <div className="drink-visual">
                <div className="drink-glow"></div>
                <img src={drink.image} alt={drink.title} className="drink-img" />
              </div>
              <div className="drink-info">
                <div className="drink-badge">
                  <Droplet size={14} /> Refresh
                </div>
                <h3 className="drink-title">{drink.title}</h3>
                <p className="drink-desc">{drink.desc}</p>
                <div className="drink-bottom">
                  <span className="drink-price">{drink.price}</span>
                  <button className="btn btn-outline drink-btn" onClick={() => addToCart(drink)}>Adicionar</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Drinks;
