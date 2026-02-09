export interface Product {
  id: number;
  name: string;
  weight: string;
  price: number;
  originalPrice: number;
  discount: string;
  image: string;
  time: string;
  category: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Fresh Tomatoes",
    weight: "500 g",
    price: 35,
    originalPrice: 45,
    discount: "22% OFF",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&h=400&fit=crop",
    time: "12 mins",
    category: "Vegetables"
  },
  {
    id: 2,
    name: "Fresh Onions",
    weight: "1 kg",
    price: 28,
    originalPrice: 40,
    discount: "30% OFF",
    image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&h=400&fit=crop",
    time: "12 mins",
    category: "Vegetables"
  },
  {
    id: 3,
    name: "Potato",
    weight: "1 kg",
    price: 20,
    originalPrice: 30,
    discount: "33% OFF",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop",
    time: "12 mins",
    category: "Vegetables"
  },
  {
    id: 4,
    name: "Capsicum",
    weight: "250 g",
    price: 40,
    originalPrice: 50,
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=400&fit=crop",
    time: "12 mins",
    category: "Vegetables"
  },
  {
    id: 5,
    name: "Lays Classic",
    weight: "52 g",
    price: 20,
    originalPrice: 20,
    discount: "",
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=400&fit=crop",
    time: "8 mins",
    category: "Snacks"
  },
  {
    id: 6,
    name: "Kurkure Masala Munch",
    weight: "55 g",
    price: 20,
    originalPrice: 20,
    discount: "",
    image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=400&fit=crop",
    time: "8 mins",
    category: "Snacks"
  },
  {
    id: 7,
    name: "Haldiram Bhujia",
    weight: "200 g",
    price: 55,
    originalPrice: 65,
    discount: "15% OFF",
    image: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&h=400&fit=crop",
    time: "8 mins",
    category: "Snacks"
  },
  {
    id: 8,
    name: "Parle-G Biscuits",
    weight: "250 g",
    price: 25,
    originalPrice: 30,
    discount: "17% OFF",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=400&fit=crop",
    time: "8 mins",
    category: "Snacks"
  },
  {
    id: 9,
    name: "Coca Cola",
    weight: "750 ml",
    price: 40,
    originalPrice: 45,
    discount: "11% OFF",
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Drinks"
  },
  {
    id: 10,
    name: "Sprite",
    weight: "750 ml",
    price: 40,
    originalPrice: 45,
    discount: "11% OFF",
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Drinks"
  },
  {
    id: 11,
    name: "Tropicana Orange Juice",
    weight: "1 L",
    price: 120,
    originalPrice: 140,
    discount: "14% OFF",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Drinks"
  },
  {
    id: 12,
    name: "Bisleri Water",
    weight: "1 L",
    price: 20,
    originalPrice: 20,
    discount: "",
    image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Drinks"
  },
  {
    id: 13,
    name: "Amul Milk",
    weight: "500 ml",
    price: 28,
    originalPrice: 30,
    discount: "7% OFF",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=400&fit=crop",
    time: "12 mins",
    category: "Dairy"
  },
  {
    id: 14,
    name: "Amul Butter",
    weight: "100 g",
    price: 50,
    originalPrice: 55,
    discount: "9% OFF",
    image: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400&h=400&fit=crop",
    time: "12 mins",
    category: "Dairy"
  },
  {
    id: 15,
    name: "Mother Dairy Curd",
    weight: "400 g",
    price: 35,
    originalPrice: 40,
    discount: "13% OFF",
    image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400&h=400&fit=crop",
    time: "12 mins",
    category: "Dairy"
  },
  {
    id: 16,
    name: "Amul Cheese Slices",
    weight: "200 g",
    price: 125,
    originalPrice: 140,
    discount: "11% OFF",
    image: "https://images.unsplash.com/photo-1552767059-ce182ead6c1b?w=400&h=400&fit=crop",
    time: "12 mins",
    category: "Dairy"
  },
  {
    id: 17,
    name: "Britannia Bread",
    weight: "400 g",
    price: 40,
    originalPrice: 45,
    discount: "11% OFF",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Snacks"
  },
  {
    id: 18,
    name: "Carrots",
    weight: "500 g",
    price: 30,
    originalPrice: 40,
    discount: "25% OFF",
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop",
    time: "12 mins",
    category: "Vegetables"
  },
  {
    id: 19,
    name: "Fresh Spinach",
    weight: "250 g",
    price: 20,
    originalPrice: 25,
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop",
    time: "12 mins",
    category: "Vegetables"
  },
  {
    id: 20,
    name: "Red Bull Energy Drink",
    weight: "250 ml",
    price: 125,
    originalPrice: 125,
    discount: "",
    image: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Drinks"
  },
  // Indian Cooking Essentials - Spices & Condiments
  {
    id: 21,
    name: "Cooking Oil (Refined)",
    weight: "1 L",
    price: 145,
    originalPrice: 160,
    discount: "9% OFF",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Cooking Essentials"
  },
  {
    id: 22,
    name: "Cumin Seeds (Jeera)",
    weight: "100 g",
    price: 55,
    originalPrice: 65,
    discount: "15% OFF",
    image: "https://images.unsplash.com/photo-1596040033229-a0b676e5f3dd?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Spices"
  },
  {
    id: 23,
    name: "Turmeric Powder (Haldi)",
    weight: "200 g",
    price: 85,
    originalPrice: 100,
    discount: "15% OFF",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Spices"
  },
  {
    id: 24,
    name: "Salt (Tata)",
    weight: "1 kg",
    price: 20,
    originalPrice: 22,
    discount: "9% OFF",
    image: "https://images.unsplash.com/photo-1599909533730-d7c42cb4d012?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Cooking Essentials"
  },
  {
    id: 25,
    name: "Red Chili Powder",
    weight: "200 g",
    price: 90,
    originalPrice: 105,
    discount: "14% OFF",
    image: "https://images.unsplash.com/photo-1583933180993-e2065e6e15e7?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Spices"
  },
  {
    id: 26,
    name: "Coriander Powder (Dhaniya)",
    weight: "200 g",
    price: 80,
    originalPrice: 95,
    discount: "16% OFF",
    image: "https://images.unsplash.com/photo-1596040033229-a0b676e5f3dd?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Spices"
  },
  {
    id: 27,
    name: "Garam Masala",
    weight: "100 g",
    price: 65,
    originalPrice: 75,
    discount: "13% OFF",
    image: "https://images.unsplash.com/photo-1596040033229-a0b676e5f3dd?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Spices"
  },
  {
    id: 28,
    name: "Mustard Seeds (Rai)",
    weight: "100 g",
    price: 45,
    originalPrice: 55,
    discount: "18% OFF",
    image: "https://images.unsplash.com/photo-1596040033229-a0b676e5f3dd?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Spices"
  },
  {
    id: 29,
    name: "Ginger Garlic Paste",
    weight: "200 g",
    price: 55,
    originalPrice: 65,
    discount: "15% OFF",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Cooking Essentials"
  },
  // Fresh Vegetables (Additional)
  {
    id: 30,
    name: "Broccoli",
    weight: "500 g",
    price: 60,
    originalPrice: 75,
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=400&fit=crop",
    time: "12 mins",
    category: "Vegetables"
  },
  {
    id: 31,
    name: "Bell Pepper (Capsicum Mix)",
    weight: "500 g",
    price: 70,
    originalPrice: 85,
    discount: "18% OFF",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=400&fit=crop",
    time: "12 mins",
    category: "Vegetables"
  },
  {
    id: 32,
    name: "Green Chilies",
    weight: "100 g",
    price: 15,
    originalPrice: 20,
    discount: "25% OFF",
    image: "https://images.unsplash.com/photo-1583659848126-b2bc631adf4a?w=400&h=400&fit=crop",
    time: "12 mins",
    category: "Vegetables"
  },
  {
    id: 33,
    name: "Fresh Ginger",
    weight: "250 g",
    price: 35,
    originalPrice: 45,
    discount: "22% OFF",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400&h=400&fit=crop",
    time: "12 mins",
    category: "Vegetables"
  },
  {
    id: 34,
    name: "Fresh Garlic",
    weight: "250 g",
    price: 40,
    originalPrice: 50,
    discount: "20% OFF",
    image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&h=400&fit=crop",
    time: "12 mins",
    category: "Vegetables"
  },
  {
    id: 35,
    name: "Fresh Coriander Leaves",
    weight: "100 g",
    price: 10,
    originalPrice: 15,
    discount: "33% OFF",
    image: "https://images.unsplash.com/photo-1583659848126-b2bc631adf4a?w=400&h=400&fit=crop",
    time: "12 mins",
    category: "Vegetables"
  },
  // Rice, Pulses & Grains
  {
    id: 36,
    name: "Basmati Rice",
    weight: "1 kg",
    price: 125,
    originalPrice: 145,
    discount: "14% OFF",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Grains"
  },
  {
    id: 37,
    name: "Toor Dal (Arhar)",
    weight: "1 kg",
    price: 115,
    originalPrice: 130,
    discount: "12% OFF",
    image: "https://images.unsplash.com/photo-1589118949207-e4d3e0f0a620?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Grains"
  },
  {
    id: 38,
    name: "Moong Dal",
    weight: "500 g",
    price: 75,
    originalPrice: 85,
    discount: "12% OFF",
    image: "https://images.unsplash.com/photo-1589118949207-e4d3e0f0a620?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Grains"
  },
  {
    id: 39,
    name: "Wheat Flour (Atta)",
    weight: "5 kg",
    price: 245,
    originalPrice: 275,
    discount: "11% OFF",
    image: "https://images.unsplash.com/photo-1574856344991-aaa31b6f4ce3?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Grains"
  },
  {
    id: 40,
    name: "Chickpeas (Chana)",
    weight: "500 g",
    price: 60,
    originalPrice: 70,
    discount: "14% OFF",
    image: "https://images.unsplash.com/photo-1589118949207-e4d3e0f0a620?w=400&h=400&fit=crop",
    time: "10 mins",
    category: "Grains"
  }
];

export const categories = ["All", "Vegetables", "Snacks", "Drinks", "Dairy", "Spices", "Cooking Essentials", "Grains"];
