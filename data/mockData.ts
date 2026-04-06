export const stats = {
  totalUsers: 120,
  totalOrders: 340,
  totalRevenue: 450000,
  totalProducts: 80,
};

export const products = [
  {
    id: "p1",
    name: "iPhone 15",
    price: 80000,
    stock: 10,
    category: "Mobile",
  },
  {
    id: "p2",
    name: "Nike Shoes",
    price: 5000,
    stock: 25,
    category: "Fashion",
  },
];

export const orders = [
  {
    id: "o1",
    customer: "Satyam",
    email: "satyam@gmail.com",
    total: 85000,
    status: "delivered",
    date: "2025-04-03",
  },
  {
    id: "o2",
    customer: "Rahul",
    email: "rahul@gmail.com",
    total: 5000,
    status: "pending",
    date: "2025-04-04",
  },
  {
    id: "o3",
    customer: "Amit",
    email: "amit@gmail.com",
    total: 12000,
    status: "cancelled",
    date: "2025-04-05",
  },
];

export const users = [
  {
    id: "u1",
    name: "Satyam Pandey",
    email: "satyam@gmail.com",
    role: "admin",
    status: "active",
    createdAt: "2025-04-01",
  },
  {
    id: "u2",
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    role: "customer",
    status: "active",
    createdAt: "2025-04-02",
  },
  {
    id: "u3",
    name: "Amit Verma",
    email: "amit@gmail.com",
    role: "customer",
    status: "inactive",
    createdAt: "2025-04-03",
  },
];