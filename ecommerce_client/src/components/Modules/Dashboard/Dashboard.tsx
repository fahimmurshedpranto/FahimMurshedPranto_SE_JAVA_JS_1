import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Dummy data start here
const products = [
  { id: 1, brand: "Corsair", category: "RAM", price: 7200, stock: 25 },
  { id: 2, brand: "G.Skill", category: "RAM", price: 6800, stock: 18 },
  { id: 3, brand: "Kingston", category: "RAM", price: 6400, stock: 30 },
  { id: 4, brand: "Patriot", category: "RAM", price: 7000, stock: 22 },
  { id: 5, brand: "ADATA", category: "RAM", price: 6600, stock: 27 },
  { id: 6, brand: "TeamGroup", category: "RAM", price: 7500, stock: 15 },
  { id: 7, brand: "Crucial", category: "RAM", price: 7100, stock: 20 },
  { id: 8, brand: "HyperX", category: "RAM", price: 7700, stock: 12 },
  { id: 9, brand: "PNY", category: "RAM", price: 6900, stock: 16 },
  { id: 10, brand: "Samsung", category: "RAM", price: 8000, stock: 28 },

  { id: 11, brand: "ASUS", category: "MOTHERBOARD", price: 14500, stock: 10 },
  { id: 12, brand: "MSI", category: "MOTHERBOARD", price: 13200, stock: 14 },
  {
    id: 13,
    brand: "Gigabyte",
    category: "MOTHERBOARD",
    price: 12800,
    stock: 9,
  },
  {
    id: 14,
    brand: "ASRock",
    category: "MOTHERBOARD",
    price: 12000,
    stock: 11,
  },
  {
    id: 15,
    brand: "Biostar",
    category: "MOTHERBOARD",
    price: 11000,
    stock: 13,
  },
  { id: 16, brand: "EVGA", category: "MOTHERBOARD", price: 12500, stock: 8 },
  {
    id: 17,
    brand: "Colorful",
    category: "MOTHERBOARD",
    price: 11800,
    stock: 7,
  },
  {
    id: 18,
    brand: "Foxconn",
    category: "MOTHERBOARD",
    price: 10500,
    stock: 12,
  },
  {
    id: 19,
    brand: "Supermicro",
    category: "MOTHERBOARD",
    price: 16000,
    stock: 6,
  },
  {
    id: 20,
    brand: "Intel",
    category: "MOTHERBOARD",
    price: 15000,
    stock: 10,
  },

  {
    id: 21,
    brand: "NVIDIA",
    category: "GRAPHICS CARD",
    price: 45000,
    stock: 5,
  },
  { id: 22, brand: "AMD", category: "GRAPHICS CARD", price: 38000, stock: 7 },
  {
    id: 23,
    brand: "Zotac",
    category: "GRAPHICS CARD",
    price: 32500,
    stock: 9,
  },
  {
    id: 24,
    brand: "Gigabyte",
    category: "GRAPHICS CARD",
    price: 40000,
    stock: 8,
  },
  { id: 25, brand: "MSI", category: "GRAPHICS CARD", price: 42000, stock: 6 },
  {
    id: 26,
    brand: "ASUS",
    category: "GRAPHICS CARD",
    price: 46000,
    stock: 5,
  },
  {
    id: 27,
    brand: "EVGA",
    category: "GRAPHICS CARD",
    price: 43000,
    stock: 7,
  },
  {
    id: 28,
    brand: "Inno3D",
    category: "GRAPHICS CARD",
    price: 31000,
    stock: 10,
  },
  {
    id: 29,
    brand: "Palit",
    category: "GRAPHICS CARD",
    price: 29500,
    stock: 12,
  },
  {
    id: 30,
    brand: "Sapphire",
    category: "GRAPHICS CARD",
    price: 37000,
    stock: 8,
  },

  { id: 31, brand: "Corsair", category: "RAM", price: 7600, stock: 18 },
  { id: 32, brand: "G.Skill", category: "RAM", price: 6900, stock: 21 },
  { id: 33, brand: "Kingston", category: "RAM", price: 6550, stock: 26 },
  { id: 34, brand: "Patriot", category: "RAM", price: 7050, stock: 19 },
  { id: 35, brand: "ADATA", category: "RAM", price: 6750, stock: 23 },
  { id: 36, brand: "TeamGroup", category: "RAM", price: 7550, stock: 14 },
  { id: 37, brand: "Crucial", category: "RAM", price: 7150, stock: 20 },
  { id: 38, brand: "HyperX", category: "RAM", price: 7800, stock: 11 },
  { id: 39, brand: "PNY", category: "RAM", price: 6950, stock: 17 },
  { id: 40, brand: "Samsung", category: "RAM", price: 8100, stock: 27 },

  { id: 41, brand: "ASUS", category: "MOTHERBOARD", price: 14800, stock: 9 },
  { id: 42, brand: "MSI", category: "MOTHERBOARD", price: 13400, stock: 13 },
  {
    id: 43,
    brand: "Gigabyte",
    category: "MOTHERBOARD",
    price: 13000,
    stock: 8,
  },
  {
    id: 44,
    brand: "ASRock",
    category: "MOTHERBOARD",
    price: 12200,
    stock: 12,
  },
  {
    id: 45,
    brand: "Biostar",
    category: "MOTHERBOARD",
    price: 11200,
    stock: 10,
  },
  { id: 46, brand: "EVGA", category: "MOTHERBOARD", price: 12700, stock: 7 },
  {
    id: 47,
    brand: "Colorful",
    category: "MOTHERBOARD",
    price: 11900,
    stock: 8,
  },
  {
    id: 48,
    brand: "Foxconn",
    category: "MOTHERBOARD",
    price: 10800,
    stock: 11,
  },
  {
    id: 49,
    brand: "Supermicro",
    category: "MOTHERBOARD",
    price: 16200,
    stock: 5,
  },
  { id: 50, brand: "Intel", category: "MOTHERBOARD", price: 15200, stock: 9 },

  {
    id: 51,
    brand: "NVIDIA",
    category: "GRAPHICS CARD",
    price: 45500,
    stock: 6,
  },
  { id: 52, brand: "AMD", category: "GRAPHICS CARD", price: 38500, stock: 7 },
  {
    id: 53,
    brand: "Zotac",
    category: "GRAPHICS CARD",
    price: 32800,
    stock: 9,
  },
  {
    id: 54,
    brand: "Gigabyte",
    category: "GRAPHICS CARD",
    price: 40500,
    stock: 8,
  },
  { id: 55, brand: "MSI", category: "GRAPHICS CARD", price: 42500, stock: 6 },
  {
    id: 56,
    brand: "ASUS",
    category: "GRAPHICS CARD",
    price: 46500,
    stock: 5,
  },
  {
    id: 57,
    brand: "EVGA",
    category: "GRAPHICS CARD",
    price: 43500,
    stock: 7,
  },
  {
    id: 58,
    brand: "Inno3D",
    category: "GRAPHICS CARD",
    price: 31500,
    stock: 10,
  },
  {
    id: 59,
    brand: "Palit",
    category: "GRAPHICS CARD",
    price: 29800,
    stock: 12,
  },
  {
    id: 60,
    brand: "Sapphire",
    category: "GRAPHICS CARD",
    price: 37500,
    stock: 8,
  },
];

const sales = [
  { productId: 1, quantity: 3, totalPrice: 22500 },
  { productId: 2, quantity: 2, totalPrice: 29000 },
  { productId: 3, quantity: 1, totalPrice: 45000 },
];
// Dummy data end here

const Dashboard = () => {
  const totalProducts = products.length;
  const totalSales = sales.reduce((sum, s) => sum + s.quantity, 0);
  const totalEarnings = sales.reduce((sum, s) => sum + s.totalPrice, 0);

  // For Pie chart by category
  const categoryData = [
    { name: "RAM", value: products.filter((p) => p.category === "RAM").length },
    {
      name: "MOTHERBOARD",
      value: products.filter((p) => p.category === "MOTHERBOARD").length,
    },
    {
      name: "GRAPHICS CARD",
      value: products.filter((p) => p.category === "GRAPHICS CARD").length,
    },
  ];

  // For Bar chart (stock per product)
  const stockData = products.map((p) => ({ name: p.brand, stock: p.stock }));

  return (
    <div className="p-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
        <div className="p-6 rounded-2xl shadow-lg bg-gradient-to-r from-blue-500 to-blue-700 text-white transform transition duration-500 hover:scale-105 hover:shadow-2xl">
          <h3 className="text-lg font-semibold">Total Products</h3>
          <p className="text-3xl font-bold mt-2 animate-pulse">
            {totalProducts}
          </p>
        </div>

        <div className="p-6 rounded-2xl shadow-lg bg-gradient-to-r from-green-500 to-green-700 text-white transform transition duration-500 hover:scale-105 hover:shadow-2xl">
          <h3 className="text-lg font-semibold">Total Sales</h3>
          <p className="text-3xl font-bold mt-2 animate-pulse">{totalSales}</p>
        </div>

        <div className="p-6 rounded-2xl shadow-lg bg-gradient-to-r from-purple-500 to-pink-600 text-white transform transition duration-500 hover:scale-105 hover:shadow-2xl">
          <h3 className="text-lg font-semibold">Total Earnings</h3>
          <p className="text-3xl font-bold mt-2 animate-bounce">
            ${totalEarnings}
          </p>
        </div>
      </div>

      <h3 className="text-lg font-semibold mb-4">Product Categories Stats:</h3>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Responsive Pie Chart */}
        <ResponsiveContainer width="100%" height={400}>
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={120}
              label
            >
              <Cell fill="#8884d8" />
              <Cell fill="#82ca9d" />
              <Cell fill="#ffc658" />
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        {/* Responsive Bar Chart */}
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={stockData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="stock" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;
