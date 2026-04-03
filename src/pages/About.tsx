
import { motion } from 'motion/react';
import { COMPANY_INFO } from '../constants';
import { CheckCircle2, Globe, Users, Award } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: <Globe className="text-earth-600" />, label: 'Global Export', value: '20+ Countries' },
    { icon: <Users className="text-earth-600" />, label: 'Skilled Artisans', value: '100+' },
    { icon: <Award className="text-earth-600" />, label: 'Quality Check', value: '100%' },
    { icon: <CheckCircle2 className="text-earth-600" />, label: 'In-house Production', value: 'Yes' },
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-20 bg-earth-100 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-earth-900 mb-6">About Our Legacy</h1>
          <p className="text-earth-600 text-lg leading-relaxed">
            Crafting stories through wood, iron, and marble since our inception in Jodhpur.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-serif font-bold text-earth-900">Excellence in Craftsmanship</h2>
                <p className="text-earth-700 leading-relaxed">
                  {COMPANY_INFO.about}
                </p>
                <p className="text-earth-700 leading-relaxed">
                  Based in the historic city of Jodhpur, Rajasthan, we draw inspiration from the rich cultural heritage and traditional techniques that have been passed down through generations of artisans. Our commitment to quality and innovation allows us to bridge the gap between traditional artistry and contemporary design.
                </p>
                <div className="grid grid-cols-2 gap-6 pt-8">
                  {stats.map((stat, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      <div className="p-2 bg-earth-100 rounded-full">{stat.icon}</div>
                      <div>
                        <div className="text-xs text-earth-500 uppercase tracking-widest">{stat.label}</div>
                        <div className="font-bold text-earth-900">{stat.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square"
            >
              <img 
                src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&q=80&w=1000" 
                alt="Artisan at work" 
                className="w-full h-full object-cover shadow-2xl rounded-sm"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-earth-200 -z-10 rounded-sm"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative py-24 bg-earth-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&q=80&w=2000" 
            alt="Texture" 
            className="w-full h-full object-cover opacity-10"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold mb-4">Our Core Values</h2>
            <div className="w-20 h-1 bg-earth-400 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Quality First', desc: 'Every product undergoes rigorous quality checks to ensure it meets international standards.' },
              { title: 'Skilled Artistry', desc: 'We empower local artisans, preserving traditional handicraft techniques while embracing modern designs.' },
              { title: 'Global Reach', desc: 'With robust export capabilities, we bring the beauty of Indian handicrafts to homes worldwide.' }
            ].map((value, idx) => (
              <div key={idx} className="text-center p-8 bg-white/5 backdrop-blur-sm border border-white/10 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-serif font-bold mb-4 uppercase tracking-wide">{value.title}</h3>
                <p className="text-earth-300 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
