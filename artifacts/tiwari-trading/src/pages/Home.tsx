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
  X
} from 'lucide-react';
import { FaWhatsapp, FaFacebookF, FaLinkedinIn, FaInstagram } from 'react-icons/fa';

import onionImg from '../assets/images/onion.png';
import chilliImg from '../assets/images/chilli.png';
import milletImg from '../assets/images/millet.png';
import gingerImg from '../assets/images/ginger.png';
import garlicImg from '../assets/images/garlic.png';
import exportImg from '../assets/images/export.png';

const slideImages = [onionImg, chilliImg, milletImg, gingerImg, garlicImg];

const products = [
  { id: 1, name: 'Premium Onion', desc: 'Fresh, pungent, and long-lasting Indian onions sourced from the finest farms.', img: onionImg },
  { id: 2, name: 'Green Chilli', desc: 'Spicy, crisp green chillies packed with flavor and vibrant color.', img: chilliImg },
  { id: 3, name: 'Millets', desc: 'Nutrient-dense, gluten-free millets including Pearl and Finger millet varieties.', img: milletImg },
  { id: 4, name: 'Fresh Ginger', desc: 'Aromatic ginger roots with optimal maturity, perfect for culinary and medicinal use.', img: gingerImg },
  { id: 5, name: 'Garlic Bundles', desc: 'Strong, flavorful white garlic with large cloves and extended shelf life.', img: garlicImg },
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

  const WHATSAPP_NUMBER = '919876543210';
  const WHATSAPP_MESSAGE = encodeURIComponent('Hello, I want to inquire about your agricultural export products (Onion, Green Chilli, Millets, Ginger, Garlic). Please share details.');
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

  return (
    <div className="font-sans min-h-screen bg-background">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-secondary py-3 shadow-lg' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          <a href="#" className="text-2xl font-bold text-white tracking-wider">
            Tiwari Trading Co.
          </a>
          <div className="hidden md:flex space-x-8 items-center">
            {['Home', 'About', 'Products', 'Why Us', 'Services', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-white/90 hover:text-primary transition-colors text-sm font-medium uppercase tracking-wide">
                {item}
              </a>
            ))}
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
              className="absolute top-full left-0 w-full bg-secondary shadow-xl flex flex-col p-4 space-y-4 md:hidden"
            >
              {['Home', 'About', 'Products', 'Why Us', 'Services', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(' ', '-')}`} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-white hover:text-primary text-lg font-medium py-2 border-b border-white/10"
                >
                  {item}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {slideImages.map((img, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ 
              opacity: index === currentSlide ? 1 : 0,
              scale: index === currentSlide ? 1 : 1.05
            }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 z-0"
          >
            <div className="absolute inset-0 bg-secondary/70 z-10" />
            <img src={img} alt="Hero Background" className="w-full h-full object-cover" />
          </motion.div>
        ))}

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
          >
            From Indian Farms to <span className="text-primary">Global Markets</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl text-white/90 mb-10 font-light"
          >
            Freshness, Quality & Trust — Delivered Worldwide
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="#contact" className="w-full sm:w-auto bg-primary text-secondary hover:bg-primary/90 px-8 py-4 rounded-sm font-semibold text-lg transition-colors flex items-center justify-center group">
              Get Quote
              <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a href="#about" className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-secondary px-8 py-4 rounded-sm font-semibold text-lg transition-colors flex items-center justify-center">
              Discover More
            </a>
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
                  <h3 className="text-4xl font-bold text-secondary mb-1">50+</h3>
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Countries Served</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Showcase */}
      <section id="products" className="py-24 bg-muted">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-primary font-bold tracking-wider uppercase mb-2">Our Offerings</h4>
            <h2 className="text-4xl font-bold text-secondary mb-4">Premium Commodities</h2>
            <p className="text-muted-foreground text-lg">Meticulously selected, sorted, and packed to meet the highest international standards.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <a href="#contact" className="text-primary font-semibold flex items-center hover:text-white transition-colors">
                      Inquire Now <ChevronRight size={18} className="ml-1" />
                    </a>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-secondary mb-3">{product.name}</h3>
                  <p className="text-muted-foreground line-clamp-3">{product.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-24 bg-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M0 40L40 0H20L0 20M40 40V20L20 40" stroke="currentColor" strokeWidth="2" fill="none"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)"/>
          </svg>
        </div>
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-primary font-bold tracking-wider uppercase mb-2">Our Advantage</h4>
            <h2 className="text-4xl font-bold mb-4">Why Partner With Us</h2>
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
                className="bg-white/5 border border-white/10 p-8 rounded-sm hover:bg-white/10 transition-colors"
              >
                <div className="text-primary mb-6">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-white/70 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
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
                    <p className="text-muted-foreground">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-muted p-3 rounded-full text-secondary mr-4">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary mb-1">Email</h4>
                    <p className="text-muted-foreground">exports@tiwaritrading.com</p>
                  </div>
                </div>
              </div>

              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white py-4 px-6 rounded-sm font-bold text-lg transition-colors flex items-center justify-center shadow-lg hover:shadow-xl"
              >
                <FaWhatsapp className="mr-2 text-2xl" /> Chat on WhatsApp
              </a>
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
                <button type="submit" className="bg-secondary text-white hover:bg-secondary/90 w-full py-4 rounded-sm font-bold text-lg transition-colors">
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
                {['Home', 'About Us', 'Our Products', 'Why Choose Us', 'Export Services', 'Contact'].map((link) => (
                  <li key={link}>
                    <a href={`#${link.split(' ')[0].toLowerCase()}`} className="hover:text-primary transition-colors flex items-center">
                      <ChevronRight size={16} className="mr-2" /> {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold text-white mb-6">Our Products</h4>
              <ul className="space-y-3">
                {['Premium Onion', 'Green Chilli', 'Millets', 'Fresh Ginger', 'Garlic Bundles'].map((prod) => (
                  <li key={prod}>
                    <a href="#products" className="hover:text-primary transition-colors flex items-center">
                      <ChevronRight size={16} className="mr-2" /> {prod}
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
