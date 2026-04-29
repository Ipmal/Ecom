export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  image: string;
  badge?: 'New' | 'Sale' | 'Pre-Order';
  category: string;
}

export interface Category {
  id: number;
  name: string;
  productCount: number;
  image: string;
  slug: string;
}

export interface Banner {
  id: number;
  label: string;
  title: string;
  image: string;
}

export const categories: Category[] = [
  { id: 1, name: 'Mobile', productCount: 21, image: '/images/categories/mobile.png', slug: 'mobile' },
  { id: 2, name: 'Computers', productCount: 35, image: '/images/categories/computers.png', slug: 'computers' },
  { id: 3, name: 'Audio & Headphones', productCount: 22, image: '/images/categories/audio.png', slug: 'audio-headphones' },
  { id: 4, name: 'Photo & Video', productCount: 18, image: '/images/categories/photo.png', slug: 'photo-video' },
  { id: 5, name: 'TVs', productCount: 9, image: '/images/categories/tvs.png', slug: 'tvs' },
  { id: 6, name: 'Appliances', productCount: 30, image: '/images/categories/appliances.png', slug: 'appliances' },
  { id: 7, name: 'Gaming', productCount: 31, image: '/images/categories/gaming.png', slug: 'gaming' },
  { id: 8, name: 'Gadgets', productCount: 18, image: '/images/categories/gadgets.png', slug: 'gadgets' },
];

export const products: Product[] = [
  { id: 1, name: 'Premium Watch 4 Mockup', brand: 'FYT', price: 299.00, image: '/images/products/watch-1.png', badge: 'New', category: 'mobile' },
  { id: 2, name: 'Pro Phone 13 Pro Demo', brand: 'Iconic', price: 730.22, image: '/images/products/phone-1.png', badge: 'New', category: 'mobile' },
  { id: 3, name: 'Premium Tablet Pro with Pencil', brand: 'Iconic', price: 942.25, image: '/images/products/tablet-1.png', badge: 'New', category: 'computers' },
  { id: 4, name: 'Cinema Display Demo', brand: 'Iconic', price: 126.26, image: '/images/products/display-1.png', badge: 'Pre-Order', category: 'computers' },
  { id: 5, name: 'Sport Smart Watch', brand: 'Bold', price: 880.49, image: '/images/products/watch-2.png', category: 'mobile' },
  { id: 6, name: 'Vintage Camera', brand: 'Pfeiffer', price: 211.49, oldPrice: 480.65, image: '/images/products/camera-1.png', badge: 'Sale', category: 'photo-video' },
  { id: 7, name: 'Light Blue Trekking Bike', brand: 'Fort Cane', price: 122.86, image: '/images/products/bike-1.png', category: 'gadgets' },
  { id: 8, name: 'Electric Fat Bike', brand: 'Furry Family', price: 982.84, image: '/images/products/bike-2.png', category: 'gadgets' },
  { id: 9, name: 'Drone Remote Controller', brand: 'FYT', price: 730.10, image: '/images/products/drone-controller.png', category: 'gadgets' },
  { id: 10, name: 'FPV High Speed Drone', brand: 'Jane Austin', price: 549.00, image: '/images/products/drone-1.png', category: 'gadgets' },
];

export const banners: Banner[] = [
  { id: 1, label: 'WEARABLES', title: 'Advanced Banners Module', image: '/images/banners/banner-1.png' },
  { id: 2, label: 'OPTIONAL LABEL', title: 'High Resolution Tablets', image: '/images/banners/banner-2.png' },
  { id: 3, label: 'FITNESS', title: 'High Resolution Tablets', image: '/images/banners/banner-3.png' },
];

export const navCategories = [
  {
    name: 'Mobile',
    count: 21,
    subcategories: ['Phones', 'Tablets', 'Watches', 'Cases', 'Accessories'],
  },
  {
    name: 'Computers',
    count: 35,
    subcategories: ['Desktops', 'Laptops', 'Monitors', 'Peripherals', 'Printers'],
  },
  {
    name: 'Audio & Headphones',
    count: 22,
    subcategories: ['Headphones', 'Earphones', 'Speakers', 'DJ Equipment', 'Microphones'],
  },
  {
    name: 'Photo & Video',
    count: 18,
    subcategories: ['Compact Cameras', 'Professional Camera', 'Lenses', 'Action Cameras', 'Drones'],
  },
  {
    name: 'TVs',
    count: 9,
    subcategories: ['Plasma', 'LCD', 'OLED', 'QLED'],
  },
  {
    name: 'Appliances',
    count: 30,
    subcategories: ['Refrigerators', 'Washers & Dryers', 'Coffee Makers', 'Mixers', 'Stoves & Ovens'],
  },
  {
    name: 'Gaming',
    count: 31,
    subcategories: ['Gaming Controllers', 'Gaming Consoles', 'Portable Gaming', 'Gaming Accessories', 'Video Games'],
  },
  {
    name: 'Gadgets',
    count: 18,
    subcategories: ['Voice Assistants', 'Virtual Reality', 'Electric Scooters', '3D Printers', 'Air Purifiers'],
  },
];
