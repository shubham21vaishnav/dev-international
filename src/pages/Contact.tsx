
import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

export default function Contact() {
  const [formState, setFormState] = React.useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For demo purposes
    alert('Thank you for your message. We will get back to you soon!');
    setFormState({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="relative py-24 bg-earth-900 text-white text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
            alt="Office" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Get In Touch</h1>
          <p className="text-earth-300 text-lg">
            Have inquiries about our products or custom manufacturing? We're here to help.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-serif font-bold text-earth-900 mb-8">Contact Information</h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-earth-100 text-earth-700 rounded-sm">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-earth-900 uppercase text-xs tracking-widest mb-2">Factory Address</h3>
                    <p className="text-earth-700 leading-relaxed">{COMPANY_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-earth-100 text-earth-700 rounded-sm">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-earth-900 uppercase text-xs tracking-widest mb-2">Mobile Numbers</h3>
                    {COMPANY_INFO.phones.map(p => (
                      <p key={p} className="text-earth-700">{p}</p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-earth-100 text-earth-700 rounded-sm">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-earth-900 uppercase text-xs tracking-widest mb-2">Email Address</h3>
                    <p className="text-earth-700">{COMPANY_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-earth-100 text-earth-700 rounded-sm">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-earth-900 uppercase text-xs tracking-widest mb-2">Business Hours</h3>
                    <p className="text-earth-700">Mon - Sat: 9:00 AM - 7:00 PM</p>
                    <p className="text-earth-700">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-earth-50 p-8 md:p-12 rounded-sm border border-earth-100">
              <h2 className="text-2xl font-serif font-bold text-earth-900 mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-earth-600 mb-2">Full Name</label>
                  <input
                    required
                    type="text"
                    value={formState.name}
                    onChange={e => setFormState({...formState, name: e.target.value})}
                    className="w-full px-4 py-3 bg-white border border-earth-200 focus:outline-none focus:ring-2 focus:ring-earth-300 transition-all"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-earth-600 mb-2">Email</label>
                    <input
                      required
                      type="email"
                      value={formState.email}
                      onChange={e => setFormState({...formState, email: e.target.value})}
                      className="w-full px-4 py-3 bg-white border border-earth-200 focus:outline-none focus:ring-2 focus:ring-earth-300 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-earth-600 mb-2">Phone</label>
                    <input
                      required
                      type="tel"
                      value={formState.phone}
                      onChange={e => setFormState({...formState, phone: e.target.value})}
                      className="w-full px-4 py-3 bg-white border border-earth-200 focus:outline-none focus:ring-2 focus:ring-earth-300 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-earth-600 mb-2">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={formState.message}
                    onChange={e => setFormState({...formState, message: e.target.value})}
                    className="w-full px-4 py-3 bg-white border border-earth-200 focus:outline-none focus:ring-2 focus:ring-earth-300 transition-all"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-earth-800 text-white font-bold uppercase tracking-[0.2em] text-sm hover:bg-earth-900 transition-all flex items-center justify-center space-x-2"
                >
                  <span>Send Inquiry</span>
                  <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[450px] w-full bg-earth-100">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.564556485303!2d72.9168923!3d26.2100845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDEyJzM2LjMiTiA3MsKwNTUnMDAuOCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={true} 
          loading="lazy"
          title="Factory Location"
        ></iframe>
      </section>
    </div>
  );
}
