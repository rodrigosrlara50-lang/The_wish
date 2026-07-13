import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Menu.css';

const categories = [
  "Todos",
  "Combos Promocionais",
  "Smashs",
  "Burgers Premium",
  "Porções",
  "Sobremesas",
  "Bebidas"
];

const menuData = [
  { id: 101, category: "Combos Promocionais", title: "Combo Casal", price: "R$ 79,90", desc: "Dois hambúrgueres incríveis a sua escolha + 02 fritas crocantes + 02 refrigerantes Lata gelados.", image: "/burger_plate.png" },
  { id: 102, category: "Combos Promocionais", title: "Wish Box", price: "R$ 129,90", desc: "6 mini burgers, onion rings, nuggets, batata cheddar com bacon e molhos especiais.", image: "/burger_plate.png" },
  { id: 103, category: "Combos Promocionais", title: "Combo Burguer Mega Melt 3.0 + Fritas", price: "R$ 48,90", desc: "Três smash burgers, três fatias de cheddar, cheddar cremoso, farofa de bacon + fritas.", image: "/burger_plate.png" },
  { id: 201, category: "Smashs", title: "Smash Burguer Salad", price: "R$ 27,90", desc: "Smash burger suculento, cheddar derretido, alface crocante e tomate fresco.", image: "/burger_plate.png" },
  { id: 202, category: "Smashs", title: "Burguer Mega Melt 3.0", price: "R$ 45,90", desc: "Três smash burgers suculentos, três fatias de cheddar, finalizado com farofa de bacon.", image: "/burger_plate.png" },
  { id: 301, category: "Burgers Premium", title: "Wish Majestic", price: "R$ 61,90", desc: "Burger 160g, 2 fatias de bacon, queijo brie empanado, toque de geleia de frutas vermelhas.", image: "/burger_plate.png" },
  { id: 302, category: "Burgers Premium", title: "Wish Vulcano", price: "R$ 61,90", desc: "Burger 160g, mussarela, catupiry empanado, cebola caramelizada, crispy, geleia de pimenta.", image: "/burger_plate.png" },
  { id: 401, category: "Porções", title: "Bolinho de costela", price: "R$ 29,90", desc: "8 bolinhos artesanais de costela desfiada. Acompanha molho barbecue. 🥩🔥🍖", image: "/burger_plate.png" },
  { id: 402, category: "Porções", title: "Batata C/ Cheddar e Bacon", price: "R$ 28,90", desc: "Batatas cobertas com cheddar cremoso e bacon crocante.", image: "/burger_plate.png" },
  { id: 501, category: "Sobremesas", title: "Milk Shake Nutella", price: "R$ 29,90", desc: "Cremoso e irresistível, uma verdadeira explosão de sabor.", image: "/burger_plate.png" },
  { id: 601, category: "Bebidas", title: "Bluebarry Limonade", price: "R$ 12,00", desc: "Refrescante e especial.", image: "/burger_plate.png" },
];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { addToCart } = useCart();

  const handleCategoryChange = (cat) => {
    setIsLoading(true);
    setActiveCategory(cat);
    setTimeout(() => {
      setIsLoading(false);
    }, 400); // Simulate tech loading
  };

  const filteredData = menuData.filter(item => {
    const matchesCat = activeCategory === "Todos" || item.category === activeCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.desc.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section className="menu-section" id="cardapio">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title text-gradient">Cardápio Dinâmico</h2>
          <div className="section-line"></div>
        </div>

        <div className="menu-controls">
          <div className="search-bar glass-panel">
            <Terminal size={18} color="#00f0ff" className="prompt-icon" />
            <span className="prompt-text">C:\TheWish&gt; search</span>
            <input 
              type="text" 
              placeholder="Busque por um produto..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search size={18} color="#a0aab2" />
          </div>

          <div className="category-filters">
            {categories.map(cat => (
              <button 
                key={cat} 
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => handleCategoryChange(cat)}
              >
                [{cat}]
              </button>
            ))}
          </div>
        </div>

        <div className="menu-content">
          {isLoading ? (
            <div className="loading-state">
              <div className="loader"></div>
              <p>Processando dados...</p>
            </div>
          ) : (
            <motion.div className="menu-grid" layout>
              <AnimatePresence>
                {filteredData.map((item) => (
                  <motion.div 
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="menu-item glass-panel"
                  >
                    <div className="menu-item-img-wrapper">
                      <img src={item.image} alt={item.title} />
                    </div>
                    <div className="menu-item-info">
                      <h4 className="item-title">{item.title}</h4>
                      <p className="item-desc">{item.desc}</p>
                      <div className="item-bottom">
                        <span className="item-price text-gradient">{item.price}</span>
                        <button className="add-btn" onClick={() => addToCart(item)}>+</button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {filteredData.length === 0 && (
                <div className="no-results">
                  <Terminal size={40} color="#ff3366" />
                  <p>ERRO 404: Nenhum produto encontrado para "{searchTerm}"</p>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Menu;
