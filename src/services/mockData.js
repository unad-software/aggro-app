// Mock data para productos
export const mockProducts = [
  {
    id: 1,
    name: 'Tomate',
    category: 'Verduras',
    price: 2500,
    unit: 'kg',
    stock: 150,
    farmerId: 1,
    farmerName: 'Juan Pérez',
    location: 'Valle del Cauca',
    image: '🍅'
  },
  {
    id: 2,
    name: 'Lechuga',
    category: 'Hortalizas',
    price: 1800,
    unit: 'kg',
    stock: 200,
    farmerId: 1,
    farmerName: 'Juan Pérez',
    location: 'Valle del Cauca',
    image: '🥬'
  },
  {
    id: 3,
    name: 'Zanahoria',
    category: 'Hortalizas',
    price: 2000,
    unit: 'kg',
    stock: 180,
    farmerId: 2,
    farmerName: 'María González',
    location: 'Cundinamarca',
    image: '🥕'
  },
  {
    id: 4,
    name: 'Manzana',
    category: 'Frutas',
    price: 3500,
    unit: 'kg',
    stock: 120,
    farmerId: 2,
    farmerName: 'María González',
    location: 'Boyacá',
    image: '🍎'
  },
  {
    id: 5,
    name: 'Naranja',
    category: 'Frutas',
    price: 2800,
    unit: 'kg',
    stock: 250,
    farmerId: 3,
    farmerName: 'Carlos Rodríguez',
    location: 'Meta',
    image: '🍊'
  },
  {
    id: 6,
    name: 'Papa',
    category: 'Tubérculos',
    price: 1500,
    unit: 'kg',
    stock: 500,
    farmerId: 3,
    farmerName: 'Carlos Rodríguez',
    location: 'Boyacá',
    image: '🥔'
  }
];

// Mock data para agricultores
export const mockFarmers = [
  {
    id: 1,
    name: 'Juan Pérez',
    email: 'juan@example.com',
    phone: '3001234567',
    location: 'Valle del Cauca',
    farm: 'Finca El Paraíso',
    products: [1, 2]
  },
  {
    id: 2,
    name: 'María González',
    email: 'maria@example.com',
    phone: '3009876543',
    location: 'Cundinamarca',
    farm: 'Finca Los Pinos',
    products: [3, 4]
  },
  {
    id: 3,
    name: 'Carlos Rodríguez',
    email: 'carlos@example.com',
    phone: '3005551234',
    location: 'Meta',
    farm: 'Finca La Esperanza',
    products: [5, 6]
  }
];

// Mock data para pedidos
export const mockOrders = [
  {
    id: 1,
    vendorId: 1,
    vendorName: 'Tienda Don Luis',
    farmerId: 1,
    farmerName: 'Juan Pérez',
    transporterId: null,
    items: [
      { productId: 1, name: 'Tomate', quantity: 50, price: 2500 },
      { productId: 2, name: 'Lechuga', quantity: 30, price: 1800 }
    ],
    total: 179000,
    status: 'pending', // pending, confirmed, in_transit, delivered, cancelled
    createdAt: '2025-11-15T10:00:00Z',
    deliveryAddress: 'Calle 50 #30-20, Bogotá'
  },
  {
    id: 2,
    vendorId: 2,
    vendorName: 'Supermercado Central',
    farmerId: 2,
    farmerName: 'María González',
    transporterId: 1,
    items: [
      { productId: 4, name: 'Manzana', quantity: 100, price: 3500 }
    ],
    total: 350000,
    status: 'in_transit',
    createdAt: '2025-11-14T14:30:00Z',
    deliveryAddress: 'Av. 68 #45-12, Bogotá'
  },
  {
    id: 3,
    vendorId: 1,
    vendorName: 'Tienda Don Luis',
    farmerId: 3,
    farmerName: 'Carlos Rodríguez',
    transporterId: 1,
    items: [
      { productId: 5, name: 'Naranja', quantity: 80, price: 2800 }
    ],
    total: 224000,
    status: 'delivered',
    createdAt: '2025-11-13T09:15:00Z',
    deliveryAddress: 'Calle 50 #30-20, Bogotá'
  }
];

// Mock data para Tendero
export const mockVendors = [
  {
    id: 1,
    name: 'Tienda Don Luis',
    owner: 'Luis Martínez',
    email: 'luis@tienda.com',
    phone: '3101234567',
    address: 'Calle 50 #30-20, Bogotá',
    type: 'Tienda de barrio'
  },
  {
    id: 2,
    name: 'Supermercado Central',
    owner: 'Ana Ramírez',
    email: 'ana@supermercado.com',
    phone: '3109876543',
    address: 'Av. 68 #45-12, Bogotá',
    type: 'Supermercado'
  }
];

// Mock data para transportadores
export const mockTransporters = [
  {
    id: 1,
    name: 'Pedro Castro',
    email: 'pedro@transporte.com',
    phone: '3207654321',
    vehicle: 'Camión Chevrolet NPR',
    plate: 'ABC123',
    capacity: '3 toneladas'
  },
  {
    id: 2,
    name: 'Roberto Díaz',
    email: 'roberto@transporte.com',
    phone: '3208765432',
    vehicle: 'Furgón Ford',
    plate: 'XYZ789',
    capacity: '2 toneladas'
  }
];

// Mock data para usuarios
export const mockUsers = [
  {
    id: 1,
    email: 'admin@aggro.com',
    password: 'admin123',
    role: 'admin',
    name: 'Administrador'
  },
  {
    id: 2,
    email: 'juan@example.com',
    password: 'farmer123',
    role: 'farmer',
    name: 'Juan Pérez',
    farmerId: 1
  },
  {
    id: 3,
    email: 'luis@tienda.com',
    password: 'vendor123',
    role: 'vendor',
    name: 'Luis Martínez',
    vendorId: 1
  },
  {
    id: 4,
    email: 'pedro@transporte.com',
    password: 'transport123',
    role: 'transporter',
    name: 'Pedro Castro',
    transporterId: 1
  }
];
