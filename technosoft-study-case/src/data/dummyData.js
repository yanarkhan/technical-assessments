import {
  Home,
  Store,
  FileText,
  Calendar,
  Users,
  Printer,
  Settings,
} from "lucide-react";

export const statWidgets = [
  {
    id: "total-revenue-card",
    name: "Total Pendapatan Hari Ini",
    description: "Kartu ringkasan total pendapatan.",
    type: "stat",
    icon: "TrendingUp",
    data: {
      title: "Total Pendapatan",
      value: "Rp 100,000,000",
      percentage: "+2.34%",
      trend: "up",
      period: "from last week",
      icon: "TrendingUp",
    },
  },
  {
    id: "products-sold-card",
    name: "Produk Terjual",
    description: "Kartu ringkasan jumlah produk terjual.",
    type: "stat",
    icon: "ShoppingBag",
    data: {
      title: "Produk Terjual",
      value: "3,054",
      percentage: "+2.34%",
      trend: "up",
      period: "from last week",
      icon: "ShoppingBag",
    },
  },
  {
    id: "sales-increase-card",
    name: "Peningkatan Penjualan",
    description: "Kartu ringkasan persentase peningkatan penjualan.",
    type: "stat",
    icon: "DollarSign",
    data: {
      title: "Peningkatan Penjualan",
      value: "13%",
      percentage: "-4.05%",
      trend: "down",
      period: "from last week",
      icon: "DollarSign",
    },
  },
  {
    id: "customer-growth-card",
    name: "Peningkatan Pelanggan",
    description: "Kartu ringkasan pertumbuhan pelanggan.",
    type: "stat",
    icon: "Users",
    data: {
      title: "Peningkatan Pelanggan",
      value: "20%",
      percentage: "+3.46%",
      trend: "up",
      period: "from last week",
      icon: "Users",
    },
  },
];

export const tableWidgets = [
  {
    id: "top-products-table",
    name: "Tabel Top Products",
    description: "Daftar produk terlaris.",
    type: "table",
    icon: "ListOrdered",
    data: [
      {
        nama: "Cafe Latte",
        id: "CLI-1023",
        penjualan: 350,
        harga: "20.000",
        stok: 150,
        status: "In Stock",
      },
      {
        nama: "Aren Latte",
        id: "DHB-3056",
        penjualan: 390,
        harga: "20.000",
        stok: 80,
        status: "Low Stock",
      },
      {
        nama: "Americano",
        id: "RNS-7892",
        penjualan: 420,
        harga: "20.000",
        stok: 200,
        status: "In Stock",
      },
      {
        nama: "Croissant",
        id: "MDI-2210",
        penjualan: 600,
        harga: "20.000",
        stok: 50,
        status: "Low Stock",
      },
      {
        nama: "Matcha Latte",
        id: "WSS-3345",
        penjualan: 280,
        harga: "20.000",
        stok: 300,
        status: "In Stock",
      },
    ],
  },
];

export const alertWidgets = [
  {
    id: "barista-alert-card",
    name: "Barista Alert",
    description: "Peringatan stok barang untuk barista.",
    type: "alert",
    icon: "BellRing",
    data: {
      message:
        "Oat Milk tinggal 2 liter lagi. Yuk restock biar racikanmu tetap juara!",
      action: "Restock Sekarang",
    },
  },
];

export const chartWidgets = [
  {
    id: "annual-revenue-chart",
    name: "Grafik Pendapatan Tahunan",
    description: "Grafik total pendapatan per bulan.",
    type: "chart",
    icon: "BarChart2",
    data: [
      { name: "Jan", 2020: 40, 2021: 24, 2022: 24 },
      { name: "Feb", 2020: 30, 2021: 13, 2022: 22 },
      { name: "Mar", 2020: 80, 2021: 98, 2022: 29 },
      { name: "Apr", 2020: 27, 2021: 39, 2022: 20 },
      { name: "May", 2020: 18, 2021: 48, 2022: 21 },
      { name: "Jun", 2020: 23, 2021: 38, 2022: 25 },
      { name: "Jul", 2020: 34, 2021: 43, 2022: 21 },
      { name: "Aug", 2020: 34, 2021: 43, 2022: 21 },
      { name: "Sep", 2020: 34, 2021: 43, 2022: 21 },
      { name: "Oct", 2020: 34, 2021: 43, 2022: 21 },
      { name: "Nov", 2020: 34, 2021: 43, 2022: 21 },
      { name: "Dec", 2020: 34, 2021: 43, 2022: 21 },
    ],
  },
];

export const notificationBannerWidget = {
  id: "notification-banner",
  name: "Notification Banner",
  description: "Peringatan penjualan harian dan produk terlaris.",
  type: "banner",
  icon: "BellRing",
  data: {
    percentage: "23%",
    product: "Kopi Susu",
  },
};

export const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: Home, path: "/" },
  {
    id: "management",
    label: "Manajemen Toko",
    icon: Store,
    path: "#",
  },
  { id: "laporan", label: "Laporan", icon: FileText, path: "#" },
  { id: "booking", label: "Booking", icon: Calendar, path: "#" },
  { id: "konsinyasi", label: "Konsinyasi", icon: Users, path: "#" },
  { id: "print", label: "Print", icon: Printer, path: "#" },
  {
    id: "pengaturan",
    label: "Pengaturan Biaya",
    icon: Settings,
    path: "#",
  },
];

export const widgetOptions = [
  ...statWidgets,
  ...tableWidgets,
  ...alertWidgets,
  ...chartWidgets,
  notificationBannerWidget,
];
