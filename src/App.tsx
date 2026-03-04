/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Instagram, 
  Facebook, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Star, 
  ShoppingBag, 
  Sparkles, 
  Heart, 
  Menu, 
  X 
} from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-luxury-cream/80 backdrop-blur-md border-b border-luxury-black/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-serif tracking-widest uppercase text-luxury-black">
          Tucci Armadio
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest font-light">
          <a href="#about" className="hover:text-luxury-taupe transition-colors">About</a>
          <a href="#collections" className="hover:text-luxury-taupe transition-colors">Collections</a>
          <a href="#visit" className="hover:text-luxury-taupe transition-colors">Visit Us</a>
          <a href="https://www.instagram.com/tucci_armadio/?hl=en" target="_blank" rel="noopener noreferrer" className="hover:text-luxury-taupe transition-colors">Instagram</a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-luxury-cream border-b border-luxury-black/5 px-6 py-8 flex flex-col space-y-6 text-center uppercase tracking-widest text-sm font-light"
        >
          <a href="#about" onClick={() => setIsOpen(false)}>About</a>
          <a href="#collections" onClick={() => setIsOpen(false)}>Collections</a>
          <a href="#visit" onClick={() => setIsOpen(false)}>Visit Us</a>
          <div className="flex justify-center space-x-6 pt-4">
            <Instagram size={20} />
            <Facebook size={20} />
          </div>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => (
  <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://picsum.photos/seed/luxury-boutique/1920/1080?grayscale" 
        alt="Luxury Fashion" 
        className="w-full h-full object-cover opacity-40"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-luxury-cream/20 via-transparent to-luxury-cream"></div>
    </div>
    
    <div className="relative z-10 text-center px-6 max-w-4xl">
      <motion.span 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-luxury-taupe uppercase tracking-[0.3em] text-sm mb-6 block"
      >
        European Luxury Aesthetic
      </motion.span>
      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-5xl md:text-8xl font-serif mb-8 leading-tight"
      >
        Luxury to Live In.<br />Style to Love.
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="text-lg md:text-xl font-light text-luxury-taupe mb-12 max-w-2xl mx-auto leading-relaxed"
      >
        Discover a curated collection of premium women’s fashion, hand-selected for quality, comfort, and timeless elegance.
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex flex-col md:flex-row items-center justify-center gap-4"
      >
        <a href="#visit" className="w-full md:w-auto px-10 py-4 bg-luxury-black text-white uppercase tracking-widest text-xs hover:bg-luxury-taupe transition-all duration-500">
          Visit Us in Unionville
        </a>
        <a href="#collections" className="w-full md:w-auto px-10 py-4 border border-luxury-black text-luxury-black uppercase tracking-widest text-xs hover:bg-luxury-black hover:text-white transition-all duration-500">
          Explore Collections
        </a>
      </motion.div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-24 px-6 bg-white">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="relative"
      >
        <img 
          src="https://picsum.photos/seed/boutique-interior/800/1000" 
          alt="Boutique Interior" 
          className="w-full h-auto luxury-shadow"
          referrerPolicy="no-referrer"
        />
        <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-luxury-beige -z-10 hidden md:block"></div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-serif mb-8">Welcome to Tucci Armadio</h2>
        <div className="space-y-6 text-luxury-taupe font-light leading-relaxed text-lg">
          <p>
            Located in the heart of Unionville, Ontario, Tucci Armadio is a beloved women’s boutique known for its exceptional quality, elevated style, and warm personalized service.
          </p>
          <p>
            With a 4.7-star Google rating and glowing client reviews, Tucci Armadio has become a destination for women who appreciate timeless fashion, luxurious fabrics, and carefully curated collections.
          </p>
          <p>
            Each piece is thoughtfully selected to offer sophistication, comfort, and effortless elegance. From everyday elevated essentials to standout statement pieces, Tucci Armadio transforms wardrobes and inspires confidence.
          </p>
          <p>
            The boutique is known for its welcoming atmosphere, beautiful selection, and one-on-one styling experience that makes every visit special.
          </p>
        </div>
      </motion.div>
    </div>
  </section>
);

const WhyShop = () => {
  const highlights = [
    "Carefully curated luxury women’s collections",
    "Premium fabrics including cashmere, linen, and cotton",
    "Elegant heels, wedges, jackets, vests, and seasonal essentials",
    "Unique statement pieces you won’t find everywhere",
    "Personalized styling guidance",
    "Warm, inviting boutique atmosphere",
    "Limited quantities for exclusive finds",
    "Seasonal sales and special releases"
  ];

  return (
    <section className="py-24 px-6 bg-luxury-beige">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif mb-4">An Exceptional Boutique Experience</h2>
        <p className="text-luxury-taupe font-light italic">Shopping here is easy, fun, and uplifting.</p>
      </div>
      
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-x-12 gap-y-6">
        {highlights.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start space-x-4 p-4 border-b border-luxury-black/5"
          >
            <Sparkles className="text-luxury-gold shrink-0 mt-1" size={18} />
            <span className="font-light text-luxury-black/80">{item}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Collections = () => {
  const categories = [
    { name: "Luxury Cashmere", img: "https://picsum.photos/seed/cashmere/600/800" },
    { name: "Elegant Jackets & Vests", img: "https://picsum.photos/seed/jackets/600/800" },
    { name: "Hand Knit Shrugs", img: "https://picsum.photos/seed/shrugs/600/800" },
    { name: "Italian Leather Accessories", img: "https://picsum.photos/seed/leather/600/800" },
    { name: "Australian Slippers", img: "https://picsum.photos/seed/slippers/600/800" },
    { name: "Timeless Dresses & Shirts", img: "https://picsum.photos/seed/dresses/600/800" },
    { name: "Capsule Wardrobe Essentials", img: "https://picsum.photos/seed/capsule/600/800" },
    { name: "Effortless Linen & Cotton", img: "https://picsum.photos/seed/linen/600/800" }
  ];

  return (
    <section id="collections" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Curated Collections</h2>
          <p className="text-luxury-taupe font-light italic">“Pieces that transform every look into something stunning.”</p>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden mb-4 relative">
                <img 
                  src={cat.img} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>
              </div>
              <h3 className="text-sm uppercase tracking-widest font-medium text-center">{cat.name}</h3>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 p-12 bg-luxury-beige text-center border border-luxury-black/5">
          <h3 className="text-2xl font-serif mb-4">Gift Cards for Special Occasions</h3>
          <p className="text-luxury-taupe font-light mb-8 max-w-xl mx-auto">Give the gift of choice and luxury with a Tucci Armadio gift card, perfect for any fashion lover.</p>
          <button className="px-10 py-3 border border-luxury-black text-xs uppercase tracking-widest hover:bg-luxury-black hover:text-white transition-all">
            Inquire In-Store
          </button>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  const testimonials = [
    { text: "Atmosphere, service and phenomenal selection.", author: "Google Review" },
    { text: "Unionville is a better place with Tucci Armadio on the street.", author: "Local Client" },
    { text: "Always exceptional.", author: "Facebook Review" },
    { text: "My favorite boutique.", author: "Loyal Customer" },
    { text: "Very good service and selection.", author: "Google Review" },
    { text: "I always find exactly what I need.", author: "Markham Resident" }
  ];

  return (
    <section className="py-24 px-6 bg-luxury-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-8">Loved by Our Clients</h2>
          <div className="flex justify-center items-center space-x-8 mb-12">
            <div className="text-center">
              <div className="flex justify-center mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} fill={i < 4 ? "#D4AF37" : "none"} stroke="#D4AF37" />)}
              </div>
              <p className="text-2xl font-serif">4.7 Stars</p>
              <p className="text-xs uppercase tracking-widest opacity-60">Google Rating</p>
            </div>
            <div className="w-px h-12 bg-white/20"></div>
            <div className="text-center">
              <div className="flex justify-center mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} fill={i < 4 ? "#D4AF37" : "none"} stroke="#D4AF37" />)}
              </div>
              <p className="text-2xl font-serif">4.6 / 5</p>
              <p className="text-xs uppercase tracking-widest opacity-60">Facebook Rating</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 border border-white/10 bg-white/5 backdrop-blur-sm flex flex-col justify-between"
            >
              <p className="text-lg font-serif italic mb-6 leading-relaxed">“{t.text}”</p>
              <p className="text-xs uppercase tracking-[0.2em] opacity-50">— {t.author}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Community = () => (
  <section className="py-24 px-6 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
      <div className="md:w-1/2 order-2 md:order-1">
        <h2 className="text-4xl md:text-5xl font-serif mb-8">More Than a Boutique</h2>
        <div className="space-y-6 text-luxury-taupe font-light leading-relaxed text-lg">
          <p>
            Tucci Armadio is more than just a place to shop; it's a Main Street Unionville fashion destination. We've created a warm, welcoming space where style meets community.
          </p>
          <p>
            It's a place our clients return to again and again, not just for the clothing, but for the personal attention and the joyful shopping experience.
          </p>
          <p>
            Whether you're a regular or visiting for the first time, you'll feel the inviting atmosphere that makes Tucci Armadio a cornerstone of Unionville's charm.
          </p>
        </div>
      </div>
      <div className="md:w-1/2 order-1 md:order-2">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative aspect-square"
        >
          <img 
            src="https://picsum.photos/seed/unionville/1000/1000" 
            alt="Unionville Atmosphere" 
            className="w-full h-full object-cover rounded-full luxury-shadow"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 border-[20px] border-luxury-beige rounded-full -z-10 translate-x-8 translate-y-8"></div>
        </motion.div>
      </div>
    </div>
  </section>
);

const VisitUs = () => (
  <section id="visit" className="py-24 px-6 bg-luxury-beige">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16">
      <div>
        <h2 className="text-4xl md:text-5xl font-serif mb-12">Visit Tucci Armadio</h2>
        
        <div className="space-y-10">
          <div className="flex items-start space-x-6">
            <MapPin className="text-luxury-taupe shrink-0" size={24} />
            <div>
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-2">Location</h4>
              <p className="text-luxury-taupe font-light">
                154 Main St Unionville<br />
                Unionville, ON L3R 2G9<br />
                Ontario, Canada
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-6">
            <Clock className="text-luxury-taupe shrink-0" size={24} />
            <div>
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-2">Hours</h4>
              <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-luxury-taupe font-light">
                <span>Tuesday – Saturday</span>
                <span>12:00 PM – 6:00 PM</span>
                <span>Sunday – Monday</span>
                <span>Closed</span>
              </div>
            </div>
          </div>

          <div className="flex items-start space-x-6">
            <Phone className="text-luxury-taupe shrink-0" size={24} />
            <div>
              <h4 className="text-xs uppercase tracking-widest font-semibold mb-2">Contact</h4>
              <p className="text-luxury-taupe font-light">(905) 943-9797</p>
              <p className="text-luxury-taupe font-light">lucia@tucciarmadio.com</p>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <p className="italic text-luxury-taupe font-light mb-8">“Visit us on beautiful Main Street Unionville and discover your new favorite pieces.”</p>
          <div className="flex space-x-4">
            <a href="tel:9059439797" className="flex items-center space-x-2 px-6 py-3 bg-luxury-black text-white text-xs uppercase tracking-widest hover:bg-luxury-taupe transition-all">
              <Phone size={14} />
              <span>Call Now</span>
            </a>
            <a href="https://www.google.com/maps/dir/?api=1&destination=154+Main+St+Unionville+ON+L3R+2G9" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 px-6 py-3 border border-luxury-black text-xs uppercase tracking-widest hover:bg-luxury-black hover:text-white transition-all">
              <MapPin size={14} />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </div>
      
      <div className="h-[500px] bg-white luxury-shadow overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-1000">
        {/* Placeholder for Map */}
        <div className="absolute inset-0 flex items-center justify-center bg-luxury-beige/50">
          <div className="text-center p-8">
            <MapPin size={48} className="mx-auto mb-4 text-luxury-taupe opacity-20" />
            <p className="text-xs uppercase tracking-widest opacity-40">Interactive Map Integration</p>
            <p className="text-[10px] mt-2 opacity-30">154 Main St Unionville, ON</p>
          </div>
        </div>
        <img 
          src="https://picsum.photos/seed/map-placeholder/800/800" 
          alt="Map Location" 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  </section>
);

const InstagramFeed = () => (
  <section className="py-24 px-6 bg-white">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif mb-4">Follow Our Style</h2>
        <p className="text-luxury-taupe font-light">
          See our newest arrivals, capsule collections, seasonal sales, and luxury pieces styled in-store.
        </p>
        <a 
          href="https://www.instagram.com/tucci_armadio/?hl=en" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 mt-6 text-luxury-black hover:text-luxury-taupe transition-colors uppercase tracking-widest text-xs font-medium"
        >
          <Instagram size={18} />
          <span>@tucci_armadio</span>
        </a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <motion.a 
            key={i}
            href="https://www.instagram.com/tucci_armadio/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 0.98 }}
            className="aspect-square overflow-hidden relative group"
          >
            <img 
              src={`https://picsum.photos/seed/insta-${i}/600/600`} 
              alt="Instagram Post" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <Instagram className="text-white" size={32} />
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  </section>
);

const FinalCTA = () => (
  <section className="py-24 px-6 bg-luxury-beige text-center relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
      <div className="absolute top-10 left-10"><Sparkles size={100} /></div>
      <div className="absolute bottom-10 right-10"><Heart size={100} /></div>
    </div>
    
    <div className="max-w-3xl mx-auto relative z-10">
      <h2 className="text-4xl md:text-6xl font-serif mb-8">Elevate Your Wardrobe</h2>
      <p className="text-lg md:text-xl font-light text-luxury-taupe mb-12 leading-relaxed">
        Step into refined style and timeless elegance at Tucci Armadio. Whether you're searching for the perfect statement piece, luxurious everyday essentials, or a meaningful gift, you’ll find something truly special.
      </p>
      <div className="flex flex-col md:flex-row items-center justify-center gap-4">
        <a href="tel:9059439797" className="w-full md:w-auto px-12 py-4 bg-luxury-black text-white uppercase tracking-widest text-xs hover:bg-luxury-taupe transition-all duration-500">
          Call Now
        </a>
        <a href="https://www.google.com/maps/dir/?api=1&destination=154+Main+St+Unionville+ON+L3R+2G9" target="_blank" rel="noopener noreferrer" className="w-full md:w-auto px-12 py-4 border border-luxury-black text-luxury-black uppercase tracking-widest text-xs hover:bg-luxury-black hover:text-white transition-all duration-500">
          Get Directions
        </a>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 px-6 bg-white border-t border-luxury-black/5">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="text-xl font-serif tracking-widest uppercase">Tucci Armadio</div>
      
      <div className="flex space-x-8 text-[10px] uppercase tracking-[0.2em] font-light">
        <a href="#" className="hover:text-luxury-taupe">Privacy Policy</a>
        <a href="#" className="hover:text-luxury-taupe">Terms of Service</a>
        <a href="#" className="hover:text-luxury-taupe">Shipping & Returns</a>
      </div>

      <div className="flex space-x-6">
        <a href="https://www.instagram.com/tucci_armadio/?hl=en" target="_blank" rel="noopener noreferrer" className="text-luxury-black hover:text-luxury-taupe transition-colors">
          <Instagram size={20} />
        </a>
        <a href="#" className="text-luxury-black hover:text-luxury-taupe transition-colors">
          <Facebook size={20} />
        </a>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-luxury-black/5 text-center">
      <p className="text-[10px] uppercase tracking-[0.3em] font-light opacity-40">
        &copy; {new Date().getFullYear()} Tucci Armadio. All Rights Reserved.
      </p>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <WhyShop />
        <Collections />
        <SocialProof />
        <Community />
        <VisitUs />
        <InstagramFeed />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
