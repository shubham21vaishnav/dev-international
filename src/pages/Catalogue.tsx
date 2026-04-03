
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter } from 'lucide-react';
import { PRODUCTS, CATEGORIES, Category } from '../constants';

export default function Catalogue() {
  const [activeCategory, setActiveCategory] = React.useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category.includes(activeCategory as Category);
    const matchesSearch = product.code.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-earth-50 min-h-screen pb-24">
      {/* Header */}
      <section className="py-16 bg-white border-b border-earth-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-serif font-bold text-earth-900 mb-8">Product Catalogue</h1>
          
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory('All')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all rounded-full border ${
                  activeCategory === 'All' ? 'bg-earth-800 text-white border-earth-800' : 'bg-white text-earth-600 border-earth-200 hover:border-earth-400'
                }`}
              >
                All
              </button>
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all rounded-full border ${
                    activeCategory === cat ? 'bg-earth-800 text-white border-earth-800' : 'bg-white text-earth-600 border-earth-200 hover:border-earth-400'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-earth-400" size={18} />
              <input
                type="text"
                placeholder="Search by code (e.g. SDI-001)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white border border-earth-200 rounded-full focus:outline-none focus:ring-2 focus:ring-earth-300 text-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-sm text-earth-500">
            Showing {filteredProducts.length} products
          </div>
          
          <motion.div 
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
          >
            <AnimatePresence mode='popLayout'>
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.code}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-white border border-earth-200 overflow-hidden product-card-hover"
                >
                  <div className="aspect-square bg-earth-100 overflow-hidden relative">
                    <img 
                      src={product.image} 
                      alt={product.code} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-earth-900/20 to-transparent"></div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-mono text-sm font-bold text-earth-900 mb-1">{product.code}</h3>
                    <div className="flex flex-wrap gap-1">
                      {product.category.map(c => (
                        <span key={c} className="text-[10px] uppercase tracking-tighter text-earth-500 bg-earth-50 px-1.5 py-0.5 rounded">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-24">
              <p className="text-earth-500 italic">No products found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
