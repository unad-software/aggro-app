import { 
  mockProducts, 
  mockFarmers, 
  mockOrders, 
  mockVendors, 
  mockTransporters,
  mockUsers 
} from './mockData';

// Simular delay de red
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Servicio de autenticación
export const authService = {
  async login(email, password) {
    await delay();
    console.log('Attempting login with:', email, password);
    console.log('Available users:', mockUsers);
    const user = mockUsers.find(u => u.email === email && u.password === password);
    console.log('User found:', user);
    if (user) {
      const { password: pwd, ...userWithoutPassword } = user;
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      return { success: true, user: userWithoutPassword };
    }
    return { success: false, error: 'Credenciales inválidas' };
  },

  async logout() {
    await delay(200);
    localStorage.removeItem('user');
    return { success: true };
  },

  getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
};

// Servicio de productos
export const productService = {
  async getAll() {
    await delay();
    return [...mockProducts];
  },

  async getById(id) {
    await delay();
    return mockProducts.find(p => p.id === id);
  },

  async getByFarmer(farmerId) {
    await delay();
    return mockProducts.filter(p => p.farmerId === farmerId);
  },

  async create(product) {
    await delay();
    const newProduct = {
      ...product,
      id: Math.max(...mockProducts.map(p => p.id)) + 1
    };
    mockProducts.push(newProduct);
    return newProduct;
  },

  async update(id, data) {
    await delay();
    const index = mockProducts.findIndex(p => p.id === id);
    if (index !== -1) {
      mockProducts[index] = { ...mockProducts[index], ...data };
      return mockProducts[index];
    }
    return null;
  },

  async delete(id) {
    await delay();
    const index = mockProducts.findIndex(p => p.id === id);
    if (index !== -1) {
      mockProducts.splice(index, 1);
      return { success: true };
    }
    return { success: false };
  }
};

// Servicio de pedidos
export const orderService = {
  async getAll() {
    await delay();
    return [...mockOrders];
  },

  async getById(id) {
    await delay();
    return mockOrders.find(o => o.id === id);
  },

  async getByVendor(vendorId) {
    await delay();
    return mockOrders.filter(o => o.vendorId === vendorId);
  },

  async getByFarmer(farmerId) {
    await delay();
    return mockOrders.filter(o => o.farmerId === farmerId);
  },

  async getByTransporter(transporterId) {
    await delay();
    return mockOrders.filter(o => o.transporterId === transporterId);
  },

  async create(order) {
    await delay();
    const newOrder = {
      ...order,
      id: Math.max(...mockOrders.map(o => o.id)) + 1,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    mockOrders.push(newOrder);
    return newOrder;
  },

  async updateStatus(id, status) {
    await delay();
    const index = mockOrders.findIndex(o => o.id === id);
    if (index !== -1) {
      mockOrders[index].status = status;
      return mockOrders[index];
    }
    return null;
  },

  async assignTransporter(orderId, transporterId) {
    await delay();
    const index = mockOrders.findIndex(o => o.id === orderId);
    if (index !== -1) {
      mockOrders[index].transporterId = transporterId;
      return mockOrders[index];
    }
    return null;
  }
};

// Servicio de agricultores
export const farmerService = {
  async getAll() {
    await delay();
    return [...mockFarmers];
  },

  async getById(id) {
    await delay();
    return mockFarmers.find(f => f.id === id);
  }
};

// Servicio de Tendero
export const vendorService = {
  async getAll() {
    await delay();
    return [...mockVendors];
  },

  async getById(id) {
    await delay();
    return mockVendors.find(v => v.id === id);
  }
};

// Servicio de transportadores
export const transporterService = {
  async getAll() {
    await delay();
    return [...mockTransporters];
  },

  async getById(id) {
    await delay();
    return mockTransporters.find(t => t.id === id);
  },

  async getAvailable() {
    await delay();
    // Retorna transportadores sin asignación activa
    return [...mockTransporters];
  }
};
