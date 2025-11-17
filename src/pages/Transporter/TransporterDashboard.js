import React, { useState, useEffect } from 'react';
import { orderService } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import Navbar from '../../components/Navbar';
import '../Vendor/VendorDashboard.css';

const TransporterDashboard = () => {
  const { user } = useAuth();
  const [availableOrders, setAvailableOrders] = useState([]);
  const [myOrders, setMyOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('available');

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadData = async () => {
    setLoading(true);
    const allOrders = await orderService.getAll();
    
    // Órdenes disponibles (confirmadas sin transportador)
    const available = allOrders.filter(o => o.status === 'confirmed' && !o.transporterId);
    
    // Mis órdenes asignadas
    const mine = await orderService.getByTransporter(user.transporterId);
    
    setAvailableOrders(available);
    setMyOrders(mine);
    setLoading(false);
  };

  const handleAcceptOrder = async (orderId) => {
    await orderService.assignTransporter(orderId, user.transporterId);
    await orderService.updateStatus(orderId, 'in_transit');
    loadData();
  };

  const handleCompleteDelivery = async (orderId) => {
    await orderService.updateStatus(orderId, 'delivered');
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
          <h1 className="dashboard-title">Panel de Transportador</h1>

          <div className="tabs">
            <button
              className={`tab ${activeTab === 'available' ? 'active' : ''}`}
              onClick={() => setActiveTab('available')}
            >
              Pedidos disponibles ({availableOrders.length})
            </button>
            <button
              className={`tab ${activeTab === 'myorders' ? 'active' : ''}`}
              onClick={() => setActiveTab('myorders')}
            >
              Mis entregas ({myOrders.length})
            </button>
          </div>

          {activeTab === 'available' && (
            <div className="orders-section">
              {availableOrders.length === 0 ? (
                <div className="empty-state">
                  <p>📦 No hay pedidos disponibles</p>
                </div>
              ) : (
                <div className="orders-list">
                  {availableOrders.map(order => {
                    const badge = getStatusBadge(order.status);
                    return (
                      <div key={order.id} className="order-card">
                        <div className="order-header">
                          <h3>Pedido #{order.id}</h3>
                          <span className={`badge ${badge.class}`}>
                            {badge.text}
                          </span>
                        </div>
                        <p><strong>Origen:</strong> {order.farmerName}</p>
                        <p><strong>Destino:</strong> {order.vendorName}</p>
                        <p><strong>Dirección:</strong> {order.deliveryAddress}</p>
                        <p><strong>Fecha:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                        <div className="order-items">
                          <strong>Productos:</strong>
                          {order.items.map((item, idx) => (
                            <div key={idx} className="order-item">
                              {item.name} - {item.quantity} unidades
                            </div>
                          ))}
                        </div>
                        <div className="order-total">
                          <strong>Valor del pedido: ${order.total.toLocaleString()}</strong>
                        </div>
                        <button
                          className="btn btn-primary mt-2"
                          onClick={() => handleAcceptOrder(order.id)}
                        >
                          Aceptar entrega
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'myorders' && (
            <div className="orders-section">
              {myOrders.length === 0 ? (
                <div className="empty-state">
                  <p>🚚 No tienes entregas asignadas</p>
                </div>
              ) : (
                <div className="orders-list">
                  {myOrders.map(order => {
                    const badge = getStatusBadge(order.status);
                    return (
                      <div key={order.id} className="order-card">
                        <div className="order-header">
                          <h3>Pedido #{order.id}</h3>
                          <span className={`badge ${badge.class}`}>
                            {badge.text}
                          </span>
                        </div>
                        <p><strong>Origen:</strong> {order.farmerName}</p>
                        <p><strong>Destino:</strong> {order.vendorName}</p>
                        <p><strong>Dirección:</strong> {order.deliveryAddress}</p>
                        <p><strong>Fecha:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                        <div className="order-items">
                          <strong>Productos:</strong>
                          {order.items.map((item, idx) => (
                            <div key={idx} className="order-item">
                              {item.name} - {item.quantity} unidades
                            </div>
                          ))}
                        </div>
                        <div className="order-total">
                          <strong>Valor del pedido: ${order.total.toLocaleString()}</strong>
                        </div>
                        {order.status === 'in_transit' && (
                          <button
                            className="btn btn-success mt-2"
                            onClick={() => handleCompleteDelivery(order.id)}
                          >
                            Marcar como entregado
                          </button>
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

export default TransporterDashboard;
