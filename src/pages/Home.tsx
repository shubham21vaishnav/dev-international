
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, PRODUCTS } from '../constants';

export default function Home() {
  const featuredProducts = PRODUCTS.slice(0, 8);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center bg-earth-100">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1581783898377-1c85bf937427?auto=format&fit=crop&q=80&w=2000" 
            alt="Handicraft Workshop" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-earth-50/80"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block text-earth-600 font-medium tracking-[0.3em] uppercase text-sm mb-6"
          >
            Established Excellence
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-serif font-bold text-earth-900 mb-8 leading-tight"
          >
            {COMPANY_INFO.tagline}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-earth-700 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Jodhpur's premier manufacturer and exporter of exquisite handcrafted wooden, iron, and marble items for a global lifestyle.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Link 
              to="/catalogue" 
              className="inline-flex items-center px-8 py-4 bg-earth-800 text-white font-medium tracking-widest uppercase text-sm hover:bg-earth-900 transition-all group"
            >
              Explore Catalogue
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-earth-900 mb-4">Our Specializations</h2>
            <div className="w-20 h-1 bg-earth-400 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Wooden Products', img: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800', desc: 'Timeless elegance in teak, mango, and acacia wood.' },
              { name: 'Iron Products', img: 'https://i.pinimg.com/236x/a0/43/8d/a0438d55ab737c26609d4fb9aa857e44.jpg' },
              { name: 'Marble Products', img: 'https://images.unsplash.com/photo-1615529328331-f8917597711f?auto=format&fit=crop&q=80&w=800', desc: 'Exquisite marble carvings and utility items.' }
            ].map((cat, idx) => (
              <motion.div 
                key={cat.name}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden aspect-[4/5] bg-earth-100"
              >
                <img 
                  src={cat.img} 
                  alt={cat.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <h3 className="text-2xl font-serif font-bold mb-2">{cat.name}</h3>
                  <p className="text-earth-100 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">{cat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-24 bg-earth-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-earth-900 mb-4">Featured Collection</h2>
              <p className="text-earth-600">A glimpse into our curated handicraft catalog.</p>
            </div>
            <Link to="/catalogue" className="text-earth-800 font-bold uppercase text-sm tracking-widest flex items-center hover:text-earth-600 transition-colors">
              View All Products <ArrowRight className="ml-2" size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featuredProducts.map((product) => (
              <div key={product.code} className="group relative aspect-square bg-white border border-earth-200 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.code} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-earth-900/0 group-hover:bg-earth-900/60 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 text-white text-center p-4">
                    <p className="font-mono text-xs mb-2">{product.code}</p>
                    <p className="text-xs uppercase tracking-widest">{product.category.join(' / ')}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
