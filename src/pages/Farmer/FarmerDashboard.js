import React, { useState, useEffect } from 'react';
import { productService, orderService } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import Navbar from '../../components/Navbar';
import '../Vendor/VendorDashboard.css';

const FarmerDashboard = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('products');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Frutas',
    price: '',
    unit: 'kg',
    stock: '',
    image: '🍎'
  });

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [productsData, ordersData] = await Promise.all([
      productService.getByFarmer(user.farmerId),
      orderService.getByFarmer(user.farmerId)
    ]);
    setProducts(productsData);
    setOrders(ordersData);
    setLoading(false);
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const product = {
      ...newProduct,
      price: parseFloat(newProduct.price),
      stock: parseFloat(newProduct.stock),
      farmerId: user.farmerId,
      farmerName: user.name,
      location: 'Tu ubicación'
    };
    await productService.create(product);
    setNewProduct({
      name: '',
      category: 'Frutas',
      price: '',
      unit: 'kg',
      stock: '',
      image: '🍎'
    });
    setShowAddProduct(false);
    loadData();
  };

  const handleUpdateStock = async (productId, newStock) => {
    await productService.update(productId, { stock: newStock });
    loadData();
  };

  const handleUpdateOrderStatus = async (orderId, status) => {
    await orderService.updateStatus(orderId, status);
    loadData();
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
          <h1 className="dashboard-title">Panel de Agricultor</h1>

          <div className="tabs">
            <button
              className={`tab ${activeTab === 'products' ? 'active' : ''}`}
              onClick={() => setActiveTab('products')}
            >
              Mis productos ({products.length})
            </button>
            <button
              className={`tab ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              Pedidos recibidos ({orders.length})
            </button>
          </div>

          {activeTab === 'products' && (
            <div className="products-section">
              <div className="flex-between mb-3">
                <h2>Productos</h2>
                <button
                  className="btn btn-primary"
                  onClick={() => setShowAddProduct(!showAddProduct)}
                >
                  {showAddProduct ? 'Cancelar' : '+ Agregar producto'}
                </button>
              </div>

              {showAddProduct && (
                <div className="card mb-3">
                  <h3 className="card-header">Craer Nuevo producto</h3>
                  <form onSubmit={handleAddProduct}>
                    <div className="grid grid-2">
                      <div className="input-group">
                        <label>Nombre</label>
                        <input
                          type="text"
                          value={newProduct.name}
                          onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                          required
                        />
                      </div>
                      <div className="input-group">
                        <label>Categoría</label>
                        <select
                          value={newProduct.category}
                          onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                        >
                          <option>Frutas</option>
                          <option>Verduras</option>
                          <option>Hortalizas</option>
                          <option>Tubérculos</option>
                        </select>
                      </div>
                      <div className="input-group">
                        <label>Precio</label>
                        <input
                          type="number"
                          value={newProduct.price}
                          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                          required
                          min="0"
                        />
                      </div>
                      <div className="input-group">
                        <label>Unidad</label>
                        <select
                          value={newProduct.unit}
                          onChange={(e) => setNewProduct({ ...newProduct, unit: e.target.value })}
                        >
                          <option>kg</option>
                          <option>lb</option>
                          <option>unidad</option>
                        </select>
                      </div>
                      <div className="input-group">
                        <label>Stock</label>
                        <input
                          type="number"
                          value={newProduct.stock}
                          onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                          required
                          min="0"
                        />
                      </div>
                      <div className="input-group">
                        <label>Emoji</label>
                        <input
                          type="text"
                          value={newProduct.image}
                          onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                          maxLength="2"
                        />
                      </div>
                    </div>
                    <button type="submit" className="btn btn-success">
                      Guardar producto
                    </button>
                  </form>
                </div>
              )}

              <div className="grid grid-3">
                {products.map(product => (
                  <div key={product.id} className="product-card">
                    <div className="product-icon">{product.image}</div>
                    <h3>{product.name}</h3>
                    <p className="product-category">{product.category}</p>
                    <div className="product-footer">
                      <span className="product-price">
                        ${product.price.toLocaleString()} / {product.unit}
                      </span>
                      <span className="product-stock">
                        Stock: {product.stock} {product.unit}
                      </span>
                    </div>
                    <div className="input-group">
                      <label>Actualizar stock</label>
                      <input
                        type="number"
                        defaultValue={product.stock}
                        onBlur={(e) => {
                          const value = parseFloat(e.target.value);
                          if (value !== product.stock && value >= 0) {
                            handleUpdateStock(product.id, value);
                          }
                        }}
                        min="0"
                      />
                    </div>
                  </div>
                ))}
              </div>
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
                        <p><strong>Tendero:</strong> {order.vendorName}</p>
                        <p><strong>Dirección:</strong> {order.deliveryAddress}</p>
                        <p><strong>Fecha:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                        <div className="order-items">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="order-item">
                              {item.name} - {item.quantity} unidades - ${(item.price * item.quantity).toLocaleString()}
                            </div>
                          ))}
                        </div>
                        <div className="order-total">
                          <strong>Total: ${order.total.toLocaleString()}</strong>
                        </div>
                        {order.status === 'pending' && (
                          <div className="flex gap-2 mt-2">
                            <button
                              className="btn btn-success"
                              onClick={() => handleUpdateOrderStatus(order.id, 'confirmed')}
                            >
                              Confirmar pedido
                            </button>
                            <button
                              className="btn btn-danger"
                              onClick={() => handleUpdateOrderStatus(order.id, 'cancelled')}
                            >
                              Cancelar
                            </button>
                          </div>
                        )}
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

export default FarmerDashboard;
