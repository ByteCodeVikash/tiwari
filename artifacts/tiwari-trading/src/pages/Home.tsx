import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRight, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  ShieldCheck, 
  PackageCheck, 
  Leaf,
  Menu,
  X,
  CreditCard,
  FileText,
  Handshake
} from 'lucide-react';
import { FaWhatsapp, FaFacebookF, FaLinkedinIn, FaInstagram } from 'react-icons/fa';

import onionImg from '../assets/images/onion.png';
import chilliImg from '../assets/images/chilli.png';
import milletImg from '../assets/images/millet.png';
import gingerImg from '../assets/images/ginger.png';
import garlicImg from '../assets/images/garlic.png';
import exportImg from '../assets/images/export.png';

// New Category Images
import cerealsImg from '../assets/images/cereals.png';
import spicesImg from '../assets/images/spices.png';
import oilseedsImg from '../assets/images/oilseeds.png';
import fruitsImg from '../assets/images/fruits.png';
import vegetablesImg from '../assets/images/vegetables.png';
import plantationImg from '../assets/images/plantation.png';
import sugarImg from '../assets/images/sugar.png';
import nutsImg from '../assets/images/nuts.png';
import marineImg from '../assets/images/marine.png';
import processedImg from '../assets/images/processed.png';
import fibresImg from '../assets/images/fibres.png';
import herbalImg from '../assets/images/herbal.png';

const slideImages = [onionImg, chilliImg, milletImg, gingerImg, garlicImg];

const categories = [
  {
    id: 'cereals',
    name: 'Cereals & Pulses',
    desc: "Premium graded grains and pulses sourced from India's finest agricultural belts, processed and packed to meet international phytosanitary standards.",
    img: cerealsImg,
    products: ['Basmati Rice', 'Non-Basmati Rice', 'Wheat', 'Maize', 'Sorghum', 'Bajra', 'Ragi', 'Chickpeas', 'Tur Dal', 'Moong Dal', 'Urad Dal', 'Masoor Dal', 'Green Peas']
  },
  {
    id: 'spices',
    name: 'Spices & Condiments',
    desc: "Aromatic Indian spices packed with natural oils and flavor — sourced directly from spice-growing regions and exported to global markets.",
    img: spicesImg,
    products: ['Red Chilli', 'Turmeric', 'Cumin', 'Coriander', 'Black Pepper', 'Cardamom', 'Ginger', 'Garlic', 'Mustard Seeds', 'Fenugreek', 'Fennel Seeds', 'Masala Blends']
  },
  {
    id: 'oilseeds',
    name: 'Oilseeds & Oils',
    desc: "High-quality oilseeds and oil products processed under hygienic conditions, offering superior oil content and shelf life for global buyers.",
    img: oilseedsImg,
    products: ['Soybean', 'Groundnut', 'Sesame Seeds', 'Sunflower Seeds', 'Mustard Seeds', 'Castor Seeds', 'Oil Cakes & Meals', 'Refined Vegetable Oils']
  },
  {
    id: 'fruits',
    name: 'Fresh Fruits',
    desc: "Fresh and dried tropical and subtropical fruits, meticulously sorted and cold-chain shipped to retain premium quality and taste.",
    img: fruitsImg,
    products: ['Alphonso Mango', 'Thompson Grapes', 'Pomegranate', 'Banana', 'Apple', 'Guava', 'Papaya', 'Citrus Fruits', 'Medjool Dates', 'Raisins', 'Mixed Dried Fruits']
  },
  {
    id: 'vegetables',
    name: 'Fresh Vegetables',
    desc: "Farm-fresh vegetables sorted, graded, and packaged under strict quality control for export to demanding international markets.",
    img: vegetablesImg,
    products: ['Onion', 'Potato', 'Tomato', 'Okra', 'French Beans', 'Green Peas', 'Cabbage', 'Cauliflower', 'Brinjal', 'Carrot', 'Pumpkin', 'Frozen Mixed Vegetables']
  },
  {
    id: 'plantation',
    name: 'Plantation & Beverages',
    desc: "India's finest plantation produce including premium teas, aromatic coffees, and tropical crops exported to beverage and processing industries worldwide.",
    img: plantationImg,
    products: ['Assam Tea', 'South Indian Coffee', 'Natural Rubber', 'Cocoa Beans', 'Arecanut', 'Betel Leaf']
  },
  {
    id: 'sugar',
    name: 'Sugar Products',
    desc: "Indian sugar products of consistent quality and specification, available in bulk shipments for food processing and direct consumption markets.",
    img: sugarImg,
    products: ['White Refined Sugar', 'Raw Sugar (ICUMSA 150)', 'Jaggery (Gur)', 'Molasses']
  },
  {
    id: 'nuts',
    name: 'Nuts & Dry Fruits',
    desc: "Premium quality nuts and dry fruits processed to international food safety standards, packed to preserve freshness and extend shelf life.",
    img: nutsImg,
    products: ['Cashew Kernels (W-180 to W-450)', 'Bold Groundnuts', 'Natural Almonds', 'Pistachios', 'Mixed Dry Fruits']
  },
  {
    id: 'marine',
    name: 'Animal & Marine Products',
    desc: "Certified Halal and export-grade animal and marine products processed in APEDA/EIC approved facilities and shipped with full documentation.",
    img: marineImg,
    products: ['Buffalo Meat (Frozen/Chilled)', 'Poultry Products', 'Dairy Products', 'Eggs', 'Fresh & Frozen Fish', 'Shrimp & Prawns', 'Marine Products']
  },
  {
    id: 'processed',
    name: 'Processed Foods',
    desc: "Value-added Indian processed food products catering to the growing global demand for authentic Indian flavors in convenient packaging.",
    img: processedImg,
    products: ['Mango Pulp & Concentrate', 'Fruit Juices', 'Indian Pickles', 'Sauces & Pastes', 'Ready-to-Eat Meals', 'Snacks & Namkeen', 'Bakery Products', 'Chocolates & Confectionery', 'Instant Mixes']
  },
  {
    id: 'fibres',
    name: 'Fibres',
    desc: "Natural fibres directly from India's cotton and jute belts — exported in bulk to textile industries, packaging manufacturers, and coir product makers globally.",
    img: fibresImg,
    products: ['Raw Cotton', 'Cotton Bales', 'Jute & Jute Products', 'Coir Fibre', 'Coir Yarn']
  },
  {
    id: 'herbal',
    name: 'Floriculture & Herbal',
    desc: "India's rich botanical heritage — from fresh floriculture exports to high-value herbal extracts and Ayurvedic raw materials in demand globally.",
    img: herbalImg,
    products: ['Fresh Cut Flowers', 'Rose Petals', 'Herbal Extracts', 'Dried Herbs', 'Moringa Products', 'Neem Products', 'Ayurvedic Herbs']
  }
];

const countries = [
  { name: 'USA', flag: '🇺🇸' },
  { name: 'UAE', flag: '🇦🇪' },
  { name: 'China', flag: '🇨🇳' },
  { name: 'Singapore', flag: '🇸🇬' },
  { name: 'Saudi Arabia', flag: '🇸🇦' },
  { name: 'Malaysia', flag: '🇲🇾' },
  { name: 'Vietnam', flag: '🇻🇳' },
  { name: 'Nepal', flag: '🇳🇵' },
  { name: 'Indonesia', flag: '🇮🇩' },
  { name: 'Australia', flag: '🇦🇺' },
  { name: 'Belgium', flag: '🇧🇪' },
  { name: 'Brazil', flag: '🇧🇷' },
  { name: 'Hong Kong', flag: '🇭🇰' },
  { name: 'Bangladesh', flag: '🇧🇩' },
  { name: 'Netherlands', flag: '🇳🇱' },
  { name: 'Sri Lanka', flag: '🇱🇰' },
  { name: 'South Africa', flag: '🇿🇦' },
  { name: 'United Kingdom', flag: '🇬🇧' }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const PHONE_NUMBER = '+919238478582';
  const WHATSAPP_NUMBER = '918319054504';
  const WHATSAPP_MESSAGE = encodeURIComponent('Hello, I want to inquire about your agricultural export products (Onion, Green Chilli, Millets, Ginger, Garlic). Please share details.');
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;
  const phoneUrl = `tel:${PHONE_NUMBER}`;

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Products', id: 'products' },
    { name: 'Global Presence', id: 'global-presence' },
    { name: 'Why Us', id: 'why-us' },
    { name: 'Services', id: 'services' },
    { name: 'Payment Terms', id: 'payment-terms' },
    { name: 'Contact', id: 'contact' }
  ];

  return (
    <div className="font-sans min-h-screen bg-background">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-secondary py-3 shadow-lg' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold text-white tracking-wider shrink-0">
            Tiwari Trading
          </a>
          <div className="hidden xl:flex space-x-6 items-center">
            {navLinks.map((item) => (
              <a key={item.name} href={`#${item.id}`} className="text-white/90 hover:text-primary transition-colors text-sm font-medium uppercase tracking-wide">
                {item.name}
              </a>
            ))}
          </div>
          <div className="hidden md:flex xl:hidden space-x-4 items-center">
             <a href="#products" className="text-white/90 hover:text-primary transition-colors text-sm font-medium uppercase tracking-wide">Products</a>
             <a href="#contact" className="text-white/90 hover:text-primary transition-colors text-sm font-medium uppercase tracking-wide">Contact</a>
             <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white p-2 ml-4">
              <Menu size={24} />
            </button>
          </div>
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white p-2">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-secondary shadow-xl flex flex-col p-4 xl:hidden max-h-[80vh] overflow-y-auto"
            >
              {navLinks.map((item) => (
                <a 
                  key={item.name} 
                  href={`#${item.id}`} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-white hover:text-primary text-lg font-medium py-3 border-b border-white/10"
                >
                  {item.name}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-28 pb-12">

        {/* Background slideshow */}
        {slideImages.map((img, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{
              opacity: index === currentSlide ? 1 : 0,
              scale: index === currentSlide ? 1 : 1.06
            }}
            transition={{ duration: 1.6 }}
            className="absolute inset-0 z-0"
          >
            <img src={img} alt="Hero Background" className="w-full h-full object-cover" />
          </motion.div>
        ))}

        {/* Single persistent dark overlay — outside the loop for consistent depth */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-secondary/85 via-secondary/70 to-secondary/80" />

        {/* Hero content */}
        <div className="relative z-20 text-center px-5 sm:px-8 max-w-5xl mx-auto w-full flex flex-col items-center">

          {/* Trade badges */}
          <motion.div
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="flex items-center justify-center gap-3 mb-10 flex-wrap"
          >
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary/70 bg-primary/20 backdrop-blur-sm text-white text-sm font-bold tracking-wide shadow-md">
              🇮🇳 Domestic Supply Across India
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/40 hidden sm:block shrink-0" />
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm text-white text-sm font-bold tracking-wide shadow-md">
              🌍 International Export Worldwide
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-5 leading-tight"
          >
            From Indian Farms to{' '}
            <span className="text-primary">Global Markets</span>
          </motion.h1>

          {/* Subheading — bolder, larger, high-contrast */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8 }}
            className="text-sm sm:text-base md:text-lg lg:text-xl font-extrabold text-primary tracking-widest uppercase mb-6"
            style={{ textShadow: '0 2px 10px rgba(0,0,0,0.6)' }}
          >
            Premium Agricultural Products&ensp;|&ensp;Domestic Supply Across India &amp; Export Worldwide
          </motion.p>

          {/* Trade description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-base md:text-lg text-white/85 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            We deal in both Domestic and International Trade — delivering quality products across India and exporting to global markets with trust and reliability.
          </motion.p>

          {/* CTA Buttons — both solid filled for strong visual parity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full max-w-sm sm:max-w-none"
          >
            <a
              href="#contact"
              className="bg-primary text-secondary hover:bg-primary/90 px-10 py-4 rounded-sm font-bold text-lg transition-all duration-300 flex items-center justify-center group shadow-xl"
            >
              Get Quote
              <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a
              href="#contact"
              className="bg-white text-secondary hover:bg-white/90 px-10 py-4 rounded-sm font-bold text-lg transition-all duration-300 flex items-center justify-center shadow-xl"
            >
              Contact Us
            </a>
          </motion.div>

          {/* Slide indicator dots */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex items-center justify-center gap-2 mt-10"
          >
            {slideImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`rounded-full transition-all duration-500 ${
                  i === currentSlide
                    ? 'w-8 h-2 bg-primary'
                    : 'w-2 h-2 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="md:w-1/2 relative"
            >
              <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4 rounded-sm" />
              <img src={exportImg} alt="Export Services" className="relative z-10 w-full h-[500px] object-cover rounded-sm shadow-xl" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="md:w-1/2"
            >
              <h4 className="text-primary font-bold tracking-wider uppercase mb-2">About Us</h4>
              <h2 className="text-4xl font-bold text-secondary mb-6 leading-tight">Decades of Excellence in Agricultural Export</h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Tiwari Trading Company is a premier exporter of high-quality Indian agricultural commodities. Rooted in rich farming traditions, we bridge the gap between local cultivators and international buyers, ensuring that the world's finest produce reaches your doorstep.
              </p>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Our rigorous quality control, state-of-the-art packaging, and efficient logistics network have established us as a trusted partner in the global market.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-4xl font-bold text-secondary mb-1">20+</h3>
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Years Experience</p>
                </div>
                <div>
                  <h3 className="text-4xl font-bold text-secondary mb-1">18+</h3>
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Countries Served</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Showcase - Full Portfolio Grid */}
      <section id="products" className="py-24 bg-muted">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-primary font-bold tracking-wider uppercase mb-2">Our Offerings</h4>
            <h2 className="text-4xl font-bold text-secondary mb-4">Complete Product Portfolio</h2>
            <p className="text-muted-foreground text-lg">12 categories. 100+ products. All meticulously sourced, graded, and exported to global markets. Click any product to inquire directly.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {categories.map((category, catIndex) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (catIndex % 3) * 0.08 }}
                className="bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col border border-border"
              >
                {/* Category Image */}
                <div className="relative h-52 overflow-hidden shrink-0">
                  <img
                    src={category.img}
                    alt={category.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/85 via-secondary/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-xl font-bold text-white leading-tight">{category.name}</h3>
                  </div>
                </div>

                {/* Category Content */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-muted-foreground text-sm mb-5 leading-relaxed border-b border-border pb-5">{category.desc}</p>

                  {/* All Products — every item visible, every item clickable */}
                  <div className="mb-5">
                    <p className="text-xs font-bold uppercase tracking-widest text-secondary/60 mb-3 flex items-center gap-1.5">
                      <PackageCheck size={13} className="text-primary" />
                      Available Products — Click to Inquire
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {category.products.map((product) => (
                        <a
                          key={product}
                          href={`https://wa.me/918319054504?text=${encodeURIComponent(`Hello, I want to inquire about ${product} export from Tiwari Trading Company. Please share details, pricing, minimum order quantity, and availability.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold border border-primary/35 text-secondary bg-primary/5 rounded-full hover:bg-primary hover:text-white hover:border-primary transition-all duration-200 group"
                        >
                          {product}
                          <ChevronRight size={11} className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Category-level WhatsApp CTA */}
                  <div className="mt-auto pt-4 border-t border-border">
                    <a
                      href={`https://wa.me/918319054504?text=${encodeURIComponent(`Hello, I want to inquire about ${category.name} export products from Tiwari Trading Company. Please share your complete product list, pricing, and export terms.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between w-full text-secondary font-semibold text-sm hover:text-primary transition-colors group"
                    >
                      <span>Inquire About {category.name}</span>
                      <span className="flex items-center gap-1 text-[#25D366]">
                        <FaWhatsapp size={16} />
                        <ChevronRight size={15} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-14">
            <p className="text-muted-foreground mb-6 text-lg">Looking for a specific product not listed above?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`https://wa.me/918319054504?text=${encodeURIComponent('Hello, I want to inquire about agricultural export products from Tiwari Trading Company. Please share your full product catalog, pricing, and export terms.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold rounded-sm text-lg transition-colors shadow-md"
              >
                <FaWhatsapp size={22} /> Chat on WhatsApp
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary hover:bg-secondary/90 text-white font-bold rounded-sm text-lg transition-colors shadow-md"
              >
                Send Inquiry Form <ChevronRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION: GLOBAL PRESENCE */}
      <section id="global-presence" className="py-24 bg-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="world-map" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="50" cy="50" r="1" fill="currentColor"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#world-map)"/>
          </svg>
        </div>
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-primary font-bold tracking-wider uppercase mb-2">Our Global Footprint</h4>
            <h2 className="text-4xl font-bold mb-4">Delivering to 18+ Countries Worldwide</h2>
            <p className="text-white/70 text-lg">A trusted export partner spanning across continents, committed to timely deliveries.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {countries.map((country, index) => (
              <motion.div 
                key={country.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex items-center justify-center space-x-3 bg-white/5 border border-primary/30 p-4 rounded-sm hover:bg-primary/20 hover:border-primary transition-all cursor-default"
              >
                <span className="text-2xl">{country.flag}</span>
                <span className="font-semibold text-sm md:text-base">{country.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-24 bg-white relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-primary font-bold tracking-wider uppercase mb-2">Our Advantage</h4>
            <h2 className="text-4xl font-bold text-secondary mb-4">Why Partner With Us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <ShieldCheck size={40} />, title: "Uncompromising Quality", desc: "Rigorous multi-stage quality checks before any shipment leaves our facilities." },
              { icon: <Globe size={40} />, title: "Global Reach", desc: "Robust logistics network ensuring timely delivery across continents." },
              { icon: <PackageCheck size={40} />, title: "Premium Packaging", desc: "Export-grade packaging that preserves freshness and prevents transit damage." },
              { icon: <Leaf size={40} />, title: "Sustainable Sourcing", desc: "Direct partnerships with farmers practicing ethical and sustainable agriculture." }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-muted border border-border p-8 rounded-sm hover:shadow-lg transition-shadow"
              >
                <div className="text-primary mb-6">{feature.icon}</div>
                <h3 className="text-xl font-bold text-secondary mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div id="services"></div>

      {/* NEW SECTION: PAYMENT TERMS */}
      <section id="payment-terms" className="py-24 bg-muted">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-primary font-bold tracking-wider uppercase mb-2">Trade With Confidence</h4>
            <h2 className="text-4xl font-bold text-secondary mb-4">Payment Terms & Trade Finance</h2>
            <p className="text-muted-foreground text-lg">Transparent, secure, and internationally accepted transaction models.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-sm border-t-4 border-primary shadow-sm"
            >
              <CreditCard className="text-primary mb-4" size={32} />
              <h3 className="text-xl font-bold text-secondary mb-3">Advance Payment</h3>
              <p className="text-muted-foreground">All orders are processed on an advance payment basis ensuring a smooth and secure transaction process.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-sm border-t-4 border-primary shadow-sm"
            >
              <Handshake className="text-primary mb-4" size={32} />
              <h3 className="text-xl font-bold text-secondary mb-3">Flexible Balance Terms</h3>
              <p className="text-muted-foreground">Balance payment terms are negotiable and finalized as per mutual agreement and order size.</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-sm border-t-4 border-primary shadow-sm"
            >
              <ShieldCheck className="text-primary mb-4" size={32} />
              <h3 className="text-xl font-bold text-secondary mb-3">Secure Transactions</h3>
              <p className="text-muted-foreground">We support wire transfer (T/T), Letter of Credit (L/C), and other internationally accepted payment modes.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white p-8 rounded-sm border-t-4 border-primary shadow-sm md:col-span-2 lg:col-span-1 lg:col-start-2"
            >
              <FileText className="text-primary mb-4" size={32} />
              <h3 className="text-xl font-bold text-secondary mb-3">Transparent Process</h3>
              <p className="text-muted-foreground">Full documentation including Invoice, Packing List, Certificate of Origin, Phytosanitary Certificate, and Bill of Lading provided for every shipment.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-white p-8 rounded-sm border-t-4 border-primary shadow-sm md:col-span-2 lg:col-span-1 lg:col-start-3"
            >
              <Globe className="text-primary mb-4" size={32} />
              <h3 className="text-xl font-bold text-secondary mb-3">Trust & Reliability</h3>
              <p className="text-muted-foreground">Our transparent terms and consistent track record have made us the preferred export partner for buyers across 18+ countries.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <h4 className="text-primary font-bold tracking-wider uppercase mb-2">Get In Touch</h4>
              <h2 className="text-4xl font-bold text-secondary mb-6">Let's Discuss Your Requirements</h2>
              <p className="text-muted-foreground mb-10 text-lg">
                Whether you need a custom quote, sample requests, or specific packaging details, our team is ready to assist you.
              </p>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start">
                  <div className="bg-muted p-3 rounded-full text-secondary mr-4">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary mb-1">Corporate Office</h4>
                    <p className="text-muted-foreground">123 Export Avenue, Financial District,<br/>Mumbai, India 400001</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-muted p-3 rounded-full text-secondary mr-4">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary mb-1">Phone</h4>
                    <a href={phoneUrl} className="text-muted-foreground hover:text-primary transition-colors">{PHONE_NUMBER}</a>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-muted p-3 rounded-full text-secondary mr-4">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary mb-1">Email</h4>
                    <a href="mailto:exports@tiwaritrading.com" className="text-muted-foreground hover:text-primary transition-colors">exports@tiwaritrading.com</a>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <a 
                  href={phoneUrl}
                  className="w-full bg-secondary hover:bg-secondary/90 text-white py-4 px-6 rounded-sm font-bold text-lg transition-colors flex items-center justify-center shadow-md"
                >
                  <Phone className="mr-2" size={24} /> Call Now
                </a>
                <a 
                  href={whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white py-4 px-6 rounded-sm font-bold text-lg transition-colors flex items-center justify-center shadow-md"
                >
                  <FaWhatsapp className="mr-2 text-2xl" /> Chat on WhatsApp
                </a>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-2/3 bg-muted p-8 md:p-12 rounded-sm"
            >
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-secondary">Full Name</label>
                    <input type="text" className="w-full p-4 border border-border bg-white rounded-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-secondary">Email Address</label>
                    <input type="email" className="w-full p-4 border border-border bg-white rounded-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="john@company.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-secondary">Phone Number</label>
                    <input type="tel" className="w-full p-4 border border-border bg-white rounded-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="+1 234 567 890" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-secondary">Country</label>
                    <input type="text" className="w-full p-4 border border-border bg-white rounded-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="United Arab Emirates" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-secondary">Message / Requirement Details</label>
                  <textarea rows={5} className="w-full p-4 border border-border bg-white rounded-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none" placeholder="Please mention products of interest, required quantity, and destination port..."></textarea>
                </div>
                <button type="submit" className="bg-primary text-secondary hover:bg-primary/90 w-full py-4 rounded-sm font-bold text-lg transition-colors">
                  Send Inquiry
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-white/80 py-16 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6 tracking-wider">Tiwari Trading Co.</h3>
              <p className="mb-6 leading-relaxed">
                Premium Indian agricultural commodities delivered to the world with uncompromised quality and trust.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-secondary transition-colors">
                  <FaFacebookF />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-secondary transition-colors">
                  <FaLinkedinIn />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-secondary transition-colors">
                  <FaInstagram />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a href={`#${link.id}`} className="hover:text-primary transition-colors flex items-center">
                      <ChevronRight size={16} className="mr-2" /> {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold text-white mb-6">Our Products</h4>
              <ul className="space-y-3">
                {categories.slice(0, 6).map((cat) => (
                  <li key={cat.id}>
                    <a href="#products" className="hover:text-primary transition-colors flex items-center">
                      <ChevronRight size={16} className="mr-2" /> {cat.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold text-white mb-6">Newsletter</h4>
              <p className="mb-4">Subscribe to get updates on market trends and our latest offerings.</p>
              <div className="flex">
                <input type="email" placeholder="Your email address" className="bg-white/10 border-none outline-none px-4 py-3 w-full text-white placeholder-white/50 rounded-l-sm" />
                <button className="bg-primary text-secondary px-4 py-3 font-bold rounded-r-sm hover:bg-primary/90 transition-colors">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; {new Date().getFullYear()} Tiwari Trading Company. All Rights Reserved.</p>
            <div className="mt-4 md:mt-0 space-x-4">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
