import React, { useState, useEffect } from 'react';
import { productService, orderService } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import Navbar from '../../components/Navbar';
import './VendorDashboard.css';

const VendorDashboard = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('products');

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [productsData, ordersData] = await Promise.all([
      productService.getAll(),
      orderService.getByVendor(user.vendorId)
    ]);
    setProducts(productsData);
    setOrders(ordersData);
    setLoading(false);
  };

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      ));
    }
  };

  const getTotalCart = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const createOrder = async () => {
    if (cart.length === 0) return;

    const order = {
      vendorId: user.vendorId,
      vendorName: user.name,
      farmerId: cart[0].farmerId,
      farmerName: cart[0].farmerName,
      items: cart.map(item => ({
        productId: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price
      })),
      total: getTotalCart(),
      deliveryAddress: 'Dirección del Tendero'
    };

    await orderService.create(order);
    setCart([]);
    loadData();
    setActiveTab('orders');
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: { class: 'badge-warning', text: 'Pendiente' },
      confirmed: { class: 'badge-info', text: 'Confirmado' },
      in_transit: { class: 'badge-primary', text: 'En tránsito' },
      delivered: { class: 'badge-success', text: 'Entregado' },
      cancelled: { class: 'badge-danger', text: 'Cancelado' }
    };
    return badges[status] || badges.pending;
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="dashboard">
        <div className="container">
          <h1 className="dashboard-title">Panel de Tendero</h1>

          <div className="tabs">
            <button
              className={`tab ${activeTab === 'products' ? 'active' : ''}`}
              onClick={() => setActiveTab('products')}
            >
              Productos disponibles
            </button>
            <button
              className={`tab ${activeTab === 'cart' ? 'active' : ''}`}
              onClick={() => setActiveTab('cart')}
            >
              Carrito ({cart.length})
            </button>
            <button
              className={`tab ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              Mis pedidos ({orders.length})
            </button>
          </div>

          {activeTab === 'products' && (
            <div className="products-section">
              <div className="grid grid-3">
                {products.map(product => (
                  <div key={product.id} className="product-card">
                    <div className="product-icon">{product.image}</div>
                    <h3>{product.name}</h3>
                    <p className="product-category">{product.category}</p>
                    <p className="product-farmer">
                      <strong>Agricultor:</strong> {product.farmerName}
                    </p>
                    <p className="product-location">📍 {product.location}</p>
                    <div className="product-footer">
                      <span className="product-price">
                        ${product.price.toLocaleString()} / {product.unit}
                      </span>
                      <span className="product-stock">
                        Stock: {product.stock} {product.unit}
                      </span>
                    </div>
                    <button
                      className="btn btn-primary"
                      onClick={() => addToCart(product)}
                    >
                      Agregar al carrito
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'cart' && (
            <div className="cart-section">
              {cart.length === 0 ? (
                <div className="empty-state">
                  <p>🛒 El carrito está vacío</p>
                  <button
                    className="btn btn-primary"
                    onClick={() => setActiveTab('products')}
                  >
                    Ver productos
                  </button>
                </div>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map(item => (
                      <div key={item.id} className="cart-item">
                        <div className="cart-item-icon">{item.image}</div>
                        <div className="cart-item-info">
                          <h4>{item.name}</h4>
                          <p>{item.farmerName}</p>
                        </div>
                        <div className="cart-item-quantity">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                        <div className="cart-item-price">
                          ${(item.price * item.quantity).toLocaleString()}
                        </div>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => removeFromCart(item.id)}
                        >
                          Eliminar
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="cart-summary">
                    <h3>Total: ${getTotalCart().toLocaleString()}</h3>
                    <button className="btn btn-success btn-lg" onClick={createOrder}>
                      Realizar pedido
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="orders-section">
              {orders.length === 0 ? (
                <div className="empty-state">
                  <p>📦 No tienes pedidos</p>
                </div>
              ) : (
                <div className="orders-list">
                  {orders.map(order => {
                    const badge = getStatusBadge(order.status);
                    return (
                      <div key={order.id} className="order-card">
                        <div className="order-header">
                          <h3>Pedido #{order.id}</h3>
                          <span className={`badge ${badge.class}`}>
                            {badge.text}
                          </span>
                        </div>
                        <p><strong>Agricultor:</strong> {order.farmerName}</p>
                        <p><strong>Fecha:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                        <div className="order-items">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="order-item">
                              {item.name} - {item.quantity} unidades
                            </div>
                          ))}
                        </div>
                        <div className="order-total">
                          <strong>Total: ${order.total.toLocaleString()}</strong>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default VendorDashboard;
