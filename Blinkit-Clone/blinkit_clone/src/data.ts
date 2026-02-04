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
  }
];

export const categories = ["All", "Vegetables", "Snacks", "Drinks", "Dairy"];
