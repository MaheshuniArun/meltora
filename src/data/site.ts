export const site = {
  name: 'Meltora Treats',
  domain: 'meltora.com',
  url: 'https://meltora.com',
  instagramHandle: '@meltoratreats',
  instagramUrl: 'https://www.instagram.com/meltoratreats/?hl=en',
  phoneDisplay: '+91 90599 31466',
  phoneRaw: '919059931466',
  location: 'Dammaiguda, Hyderabad',
  tagline: 'Where every bite melts in mouth',
  description:
    'Meltora Treats is a Dammaiguda, Hyderabad-based home bakery offering brownies, cakes, cookies, kunafa specials, dessert boxes, and gifting treats.',
};

export const whatsappUrl = `https://wa.me/${site.phoneRaw}?text=${encodeURIComponent(
  'Hi Meltora Treats, I would like to place an order.'
)}`;

export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/menu/', label: 'Menu' },
  { href: '/about/', label: 'About' },
  { href: '/gallery/', label: 'Gallery' },
  { href: '/order/', label: 'Order' },
  { href: '/contact/', label: 'Contact' },
];

export const products = [
  {
    id: 1,
    name: 'Brownie Box',
    category: 'Brownies',
    description: 'Six irresistible brownie flavors layered with chocolate, crunch, and rich homemade sweetness.',
    price: 'Ask for price',
    image: '/images/brownie-box.png',
  },
  {
    id: 2,
    name: 'Assorted Brownies',
    category: 'Brownies',
    description: 'A chocolate-rich mix for brownie lovers, packed fresh for sharing or gifting.',
    price: 'DM for price',
    image: '/images/hero-dessert-box.png',
  },
  {
    id: 3,
    name: 'Kunafa Brownie Cake',
    category: 'Kunafa',
    description: 'A fusion dessert with fudgy brownie depth and golden kunafa crunch.',
    price: 'Ask for price',
    image: '/images/kunafa-desserts.png',
  },
  {
    id: 4,
    name: 'Dubai Kunafa Bento Cake',
    category: 'Cakes',
    description: 'A celebration-ready bento cake inspired by creamy pistachio and kunafa textures.',
    price: 'DM for price',
    image: '/images/kunafa-desserts.png',
  },
  {
    id: 5,
    name: 'Cookie Tin',
    category: 'Cookies',
    description: 'A cute dessert tin filled with homemade cookies for gifting and snacking.',
    price: 'Ask for price',
    image: '/images/kunafa-desserts.png',
  },
  {
    id: 6,
    name: 'Custom Brownie Slab',
    category: 'Gifting',
    description: 'Personalized brownie slabs for birthdays, celebrations, and sweet surprises.',
    price: 'DM for price',
    image: '/images/brownie-box.png',
  },
  {
    id: 7,
    name: 'Nutella Blast',
    category: 'Dessert Boxes',
    description: 'A rich chocolate dessert option made for deep cocoa and hazelnut cravings.',
    price: 'Ask for price',
    image: '/images/hero-dessert-box.png',
  },
  {
    id: 8,
    name: 'Pistachio Kunafa Tub',
    category: 'Kunafa',
    description: 'Creamy pistachio layers with a crisp kunafa finish and premium dessert-box feel.',
    price: 'DM for price',
    image: '/images/kunafa-desserts.png',
  },
];

export const categories = ['All', 'Brownies', 'Cakes', 'Cookies', 'Kunafa', 'Dessert Boxes', 'Gifting'];

export const reviews = [
  {
    name: 'A Meltora customer',
    text: 'Loved the brownies. Super fresh, rich, and perfect for gifting.',
  },
  {
    name: 'Birthday order',
    text: 'The dessert box looked premium and tasted homemade in the best way.',
  },
  {
    name: 'Chocolate lover',
    text: 'The brownie flavors were indulgent, soft, and packed beautifully.',
  },
];

export const gallery = [
  { src: '/images/brownie-box.png', alt: 'Assorted Meltora brownie box with six brownie flavors' },
  { src: '/images/hero-dessert-box.png', alt: 'Chocolate dessert gift box with brownies and toppings' },
  { src: '/images/kunafa-desserts.png', alt: 'Pistachio kunafa dessert tub with bento cake and cookie tin' },
  { src: '/images/brownie-box.png', alt: 'Premium brownie box for gifting in Hyderabad' },
  { src: '/images/kunafa-desserts.png', alt: 'Kunafa dessert, cake, and cookie gifting treats' },
  { src: '/images/hero-dessert-box.png', alt: 'Homemade chocolate treats from Meltora Treats' },
];
