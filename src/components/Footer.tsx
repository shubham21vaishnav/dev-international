
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

export default function Footer() {
  return (
    <footer className="bg-earth-900 text-earth-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-serif text-2xl font-bold mb-6 uppercase tracking-wider">{COMPANY_INFO.name}</h3>
            <p className="text-earth-300 max-w-md mb-6 leading-relaxed">
              Premium manufacturer and exporter of wooden, iron, and marble handicraft products from the heart of Jodhpur.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-earth-300 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-earth-300 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-earth-300 hover:text-white transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase text-sm tracking-widest">Quick Links</h4>
            <ul className="space-y-4 text-earth-300 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/catalogue" className="hover:text-white transition-colors">Catalogue</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase text-sm tracking-widest">Contact Us</h4>
            <ul className="space-y-4 text-earth-300 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="shrink-0" />
                <div>
                  {COMPANY_INFO.phones.map(p => <div key={p}>{p}</div>)}
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-earth-800 pt-8 text-center text-earth-400 text-xs">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
