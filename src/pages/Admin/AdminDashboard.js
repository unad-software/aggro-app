import React, { useState, useEffect } from 'react';
import {
  productService,
  orderService,
  farmerService,
  vendorService,
  transporterService
} from '../../services/api';
import Navbar from '../../components/Navbar';
import '../Vendor/VendorDashboard.css';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalFarmers: 0,
    totalVendors: 0,
    totalTransporters: 0,
    revenue: 0
  });
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [farmers, setFarmers] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [transporters, setTransporters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('stats');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [
      productsData,
      ordersData,
      farmersData,
      vendorsData,
      transportersData
    ] = await Promise.all([
      productService.getAll(),
      orderService.getAll(),
      farmerService.getAll(),
      vendorService.getAll(),
      transporterService.getAll()
    ]);

    setProducts(productsData);
    setOrders(ordersData);
    setFarmers(farmersData);
    setVendors(vendorsData);
    setTransporters(transportersData);

    const revenue = ordersData
      .filter(o => o.status === 'delivered')
      .reduce((sum, o) => sum + o.total, 0);

    setStats({
      totalProducts: productsData.length,
      totalOrders: ordersData.length,
      totalFarmers: farmersData.length,
      totalVendors: vendorsData.length,
      totalTransporters: transportersData.length,
      revenue
    });

    setLoading(false);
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
          <h1 className="dashboard-title">Panel de Administración</h1>

          <div className="tabs">
            <button
              className={`tab ${activeTab === 'stats' ? 'active' : ''}`}
              onClick={() => setActiveTab('stats')}
            >
              Estadísticas
            </button>
            <button
              className={`tab ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              Pedidos ({orders.length})
            </button>
            <button
              className={`tab ${activeTab === 'products' ? 'active' : ''}`}
              onClick={() => setActiveTab('products')}
            >
              Productos ({products.length})
            </button>
            <button
              className={`tab ${activeTab === 'users' ? 'active' : ''}`}
              onClick={() => setActiveTab('users')}
            >
              Usuarios
            </button>
          </div>

          {activeTab === 'stats' && (
            <div className="stats-section">
              <div className="grid grid-3">
                <div className="stat-card">
                  <div className="stat-icon">📦</div>
                  <h3>Total Pedidos</h3>
                  <p className="stat-value">{stats.totalOrders}</p>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">🌾</div>
                  <h3>Productos</h3>
                  <p className="stat-value">{stats.totalProducts}</p>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">💰</div>
                  <h3>Ingresos Totales</h3>
                  <p className="stat-value">${stats.revenue.toLocaleString()}</p>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">👨‍🌾</div>
                  <h3>Agricultores</h3>
                  <p className="stat-value">{stats.totalFarmers}</p>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">🏪</div>
                  <h3>Tenderos</h3>
                  <p className="stat-value">{stats.totalVendors}</p>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">🚚</div>
                  <h3>Transportadores</h3>
                  <p className="stat-value">{stats.totalTransporters}</p>
                </div>
              </div>

              <div className="card mt-4">
                <h3 className="card-header">Estado de Pedidos</h3>
                <div className="grid grid-4">
                  <div className="status-item">
                    <span className="badge badge-warning">Pendientes</span>
                    <p>{orders.filter(o => o.status === 'pending').length}</p>
                  </div>
                  <div className="status-item">
                    <span className="badge badge-info">Confirmados</span>
                    <p>{orders.filter(o => o.status === 'confirmed').length}</p>
                  </div>
                  <div className="status-item">
                    <span className="badge badge-primary">En tránsito</span>
                    <p>{orders.filter(o => o.status === 'in_transit').length}</p>
                  </div>
                  <div className="status-item">
                    <span className="badge badge-success">Entregados</span>
                    <p>{orders.filter(o => o.status === 'delivered').length}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="orders-section">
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
                      <div className="grid grid-2">
                        <div>
                          <p><strong>Agricultor:</strong> {order.farmerName}</p>
                          <p><strong>Tendero:</strong> {order.vendorName}</p>
                        </div>
                        <div>
                          <p><strong>Fecha:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                          <p><strong>Dirección:</strong> {order.deliveryAddress}</p>
                        </div>
                      </div>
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
            </div>
          )}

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
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="users-section">
              <div className="card mb-3">
                <h3 className="card-header">Agricultores</h3>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Nombre</th>
                      <th>Finca</th>
                      <th>Ubicación</th>
                      <th>Teléfono</th>
                      <th>Email</th>
                    </tr>
                  </thead>
                  <tbody>
                    {farmers.map(farmer => (
                      <tr key={farmer.id}>
                        <td>{farmer.name}</td>
                        <td>{farmer.farm}</td>
                        <td>{farmer.location}</td>
                        <td>{farmer.phone}</td>
                        <td>{farmer.email}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="card mb-3">
                <h3 className="card-header">Tendero</h3>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Negocio</th>
                      <th>Propietario</th>
                      <th>Tipo</th>
                      <th>Dirección</th>
                      <th>Teléfono</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vendors.map(vendor => (
                      <tr key={vendor.id}>
                        <td>{vendor.name}</td>
                        <td>{vendor.owner}</td>
                        <td>{vendor.type}</td>
                        <td>{vendor.address}</td>
                        <td>{vendor.phone}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="card">
                <h3 className="card-header">Transportadores</h3>
                <table className="table">
                  <thead>
                    <tr>
                      <th>Nombre</th>
                      <th>Vehículo</th>
                      <th>Placa</th>
                      <th>Capacidad</th>
                      <th>Teléfono</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transporters.map(transporter => (
                      <tr key={transporter.id}>
                        <td>{transporter.name}</td>
                        <td>{transporter.vehicle}</td>
                        <td>{transporter.plate}</td>
                        <td>{transporter.capacity}</td>
                        <td>{transporter.phone}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
