import React from 'react';
import { ShoppingCart, X, Plus, Minus, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { 
    cartItems, 
    isCartOpen, 
    setIsCartOpen, 
    removeFromCart, 
    updateQuantity, 
    cartTotal,
    itemsCount 
  } = useCart();

  const formatPrice = (value) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    let message = `Olá, The Wish! Gostaria de finalizar o seguinte pedido:\n\n`;
    
    cartItems.forEach(item => {
      message += `${item.quantity}x ${item.title} - ${item.price}\n`;
    });
    
    message += `\nTotal: ${formatPrice(cartTotal)}\n\n`;
    message += `Qual o tempo de entrega e as formas de pagamento?`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = "5511944643852"; // (11) 94464-3852
    
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <>
      {/* Floating Button */}
      <button 
        className="floating-cart-btn" 
        onClick={() => setIsCartOpen(true)}
      >
        <ShoppingCart size={24} color="#fff" />
        {itemsCount > 0 && <span className="cart-badge">{itemsCount}</span>}
      </button>

      {/* Cart Drawer */}
      <div className={`cart-overlay ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)}></div>
      <div className={`cart-drawer glass-panel ${isCartOpen ? 'open' : ''}`}>
        
        <div className="cart-header">
          <div className="cart-title">
            <ShoppingCart size={20} className="icon-accent" />
            <h3>Seu Pedido</h3>
          </div>
          <button className="close-cart-btn" onClick={() => setIsCartOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <ShoppingCart size={48} color="rgba(255,255,255,0.1)" />
              <p>Nenhum item adicionado à matriz ainda.</p>
            </div>
          ) : (
            cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} className="cart-item-img" />
                <div className="cart-item-info">
                  <h4>{item.title}</h4>
                  <span className="cart-item-price">{item.price}</span>
                  
                  <div className="cart-item-actions">
                    <div className="quantity-controls">
                      <button onClick={() => updateQuantity(item.id, -1)}><Minus size={14} /></button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)}><Plus size={14} /></button>
                    </div>
                    <button className="remove-item-btn" onClick={() => removeFromCart(item.id)}>
                      Remover
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-total-row">
            <span>TOTAL ESTIMADO:</span>
            <span className="cart-total-value text-gradient">{formatPrice(cartTotal)}</span>
          </div>
          <button 
            className="btn btn-whatsapp" 
            onClick={handleCheckout}
            disabled={cartItems.length === 0}
          >
            <MessageCircle size={20} />
            Finalizar Pedido no WhatsApp
          </button>
        </div>
      </div>
    </>
  );
};

export default Cart;
