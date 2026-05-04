"use client";

import { useState } from 'react';

export default function Page() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderContent = () => {
    switch(currentPage) {
      case 'home':
        return (
          <div className="space-y-16">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 text-white py-24 px-4">
              <div className="max-w-6xl mx-auto text-center">
                <h1 className="text-5xl md:text-7xl font-bold mb-6">The Herbal World</h1>
                <p className="text-xl md:text-2xl mb-8 text-green-100">Discover Nature&apos;s Healing Power</p>
                <button 
                  onClick={() => setCurrentPage('products')}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg"
                >
                  Explore Products
                </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
            </section>

            {/* Features */}
            <section className="max-w-6xl mx-auto px-4 py-16">
              <h2 className="text-4xl font-bold text-center mb-12 text-green-800">Why Choose Us?</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-green-500 hover:shadow-2xl transition-shadow">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-center mb-2 text-green-800">100% Natural</h3>
                  <p className="text-gray-600 text-center">Pure organic ingredients sourced directly from nature</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-orange-500 hover:shadow-2xl transition-shadow">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-center mb-2 text-orange-800">Fast Delivery</h3>
                  <p className="text-gray-600 text-center">Quick and reliable shipping worldwide</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-blue-500 hover:shadow-2xl transition-shadow">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-center mb-2 text-blue-800">Quality Assured</h3>
                  <p className="text-gray-600 text-center">Lab tested and certified products</p>
                </div>
              </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16 px-4">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Start Your Wellness Journey Today</h2>
                <p className="text-xl mb-8 text-blue-100">Join thousands of satisfied customers</p>
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg"
                >
                  Get In Touch
                </button>
              </div>
            </section>
          </div>
        );

      case 'services':
        return (
          <div className="max-w-6xl mx-auto px-4 py-12">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-green-800">Our Services</h1>
            <p className="text-xl text-center mb-12 text-gray-600">Comprehensive herbal solutions for your wellness</p>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-xl border-l-4 border-green-500 hover:shadow-2xl transition-all">
                <h3 className="text-2xl font-bold mb-4 text-green-800">Herbal Consultations</h3>
                <p className="text-gray-600 mb-4">Expert guidance from certified herbalists to address your specific health concerns naturally.</p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Personalized wellness plans</li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Dietary recommendations</li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span> Lifestyle modifications</li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-xl border-l-4 border-orange-500 hover:shadow-2xl transition-all">
                <h3 className="text-2xl font-bold mb-4 text-orange-800">Custom Formulations</h3>
                <p className="text-gray-600 mb-4">Tailored herbal blends created specifically for your unique needs and preferences.</p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center"><span className="text-orange-500 mr-2">✓</span> Individual ingredient selection</li>
                  <li className="flex items-center"><span className="text-orange-500 mr-2">✓</span> Potency customization</li>
                  <li className="flex items-center"><span className="text-orange-500 mr-2">✓</span> Various delivery formats</li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-xl border-l-4 border-blue-500 hover:shadow-2xl transition-all">
                <h3 className="text-2xl font-bold mb-4 text-blue-800">Workshops & Training</h3>
                <p className="text-gray-600 mb-4">Learn the art of herbalism through our educational programs and hands-on workshops.</p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center"><span className="text-blue-500 mr-2">✓</span> Beginner to advanced courses</li>
                  <li className="flex items-center"><span className="text-blue-500 mr-2">✓</span> Online and in-person options</li>
                  <li className="flex items-center"><span className="text-blue-500 mr-2">✓</span> Certification programs</li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-xl border-l-4 border-green-600 hover:shadow-2xl transition-all">
                <h3 className="text-2xl font-bold mb-4 text-green-900">Wholesale & Bulk Orders</h3>
                <p className="text-gray-600 mb-4">Special pricing for retailers, practitioners, and bulk herbal enthusiasts.</p>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center"><span className="text-green-600 mr-2">✓</span> Volume discounts</li>
                  <li className="flex items-center"><span className="text-green-600 mr-2">✓</span> Private labeling options</li>
                  <li className="flex items-center"><span className="text-green-600 mr-2">✓</span> Dropshipping available</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="max-w-6xl mx-auto px-4 py-12">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-green-800">Contact Us</h1>
            <p className="text-xl text-center mb-12 text-gray-600">We&apos;d love to hear from you</p>
            
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <h3 className="text-xl font-bold mb-4 text-green-800">Get In Touch</h3>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                      <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="Your name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="your@email.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                      <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="Your message..."></textarea>
                    </div>
                    <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors">
                      Send Message
                    </button>
                  </form>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-6 rounded-xl shadow-lg">
                  <h3 className="text-xl font-bold mb-4">Contact Information</h3>
                  <div className="space-y-3">
                    <p className="flex items-center">
                      <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      123 Herbal Lane, Nature City, NC 12345
                    </p>
                    <p className="flex items-center">
                      <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      +1 (555) 123-4567
                    </p>
                    <p className="flex items-center">
                      <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      info@theherbalworld.com
                    </p>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-6 rounded-xl shadow-lg">
                  <h3 className="text-xl font-bold mb-4">Business Hours</h3>
                  <div className="space-y-2">
                    <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p>Saturday: 10:00 AM - 4:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-6 rounded-xl shadow-lg">
                  <h3 className="text-xl font-bold mb-4">Follow Us</h3>
                  <div className="flex space-x-4">
                    <a href="#" className="hover:opacity-80 transition-opacity">Facebook</a>
                    <a href="#" className="hover:opacity-80 transition-opacity">Instagram</a>
                    <a href="#" className="hover:opacity-80 transition-opacity">Twitter</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'products':
        return (
          <div className="max-w-6xl mx-auto px-4 py-12">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-4 text-green-800">Our Products</h1>
            <p className="text-xl text-center mb-12 text-gray-600">Premium herbal products for your wellness journey</p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1">
                <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                  <svg className="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-green-800">Organic Ashwagandha</h3>
                  <p className="text-gray-600 mb-4">Adaptogenic herb for stress relief and energy</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-orange-600">$24.99</span>
                    <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1">
                <div className="h-48 bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                  <svg className="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-orange-800">Turmeric Capsules</h3>
                  <p className="text-gray-600 mb-4">Powerful anti-inflammatory with curcumin</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-orange-600">$19.99</span>
                    <button className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1">
                <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                  <svg className="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-blue-800">Holy Basil Tea</h3>
                  <p className="text-gray-600 mb-4">Sacred herb for mental clarity and calm</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-orange-600">$14.99</span>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1">
                <div className="h-48 bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                  <svg className="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-green-800">Ginseng Extract</h3>
                  <p className="text-gray-600 mb-4">Energy booster and immune support</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-orange-600">$29.99</span>
                    <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1">
                <div className="h-48 bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center">
                  <svg className="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-orange-800">Ginger Root Powder</h3>
                  <p className="text-gray-600 mb-4">Digestive aid and anti-nausea support</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-orange-600">$12.99</span>
                    <button className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1">
                <div className="h-48 bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                  <svg className="w-24 h-24 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-blue-800">Elderberry Syrup</h3>
                  <p className="text-gray-600 mb-4">Immune boosting seasonal support</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-orange-600">$18.99</span>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                The Herbal World
              </span>
            </div>
            
            <div className="hidden md:flex space-x-1">
              {['home', 'services', 'products', 'contact'].map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    currentPage === page
                      ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                      : 'text-gray-700 hover:bg-green-50 hover:text-green-700'
                  }`}
                >
                  {page.charAt(0).toUpperCase() + page.slice(1)}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <select 
                value={currentPage}
                onChange={(e) => setCurrentPage(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg bg-white"
              >
                {['home', 'services', 'products', 'contact'].map((page) => (
                  <option key={page} value={page}>
                    {page.charAt(0).toUpperCase() + page.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-green-800 to-green-900 text-white py-12 px-4 mt-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">The Herbal World</h3>
              <p className="text-green-200">Your trusted source for premium herbal products and natural wellness solutions.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-green-200">
                <li><button onClick={() => setCurrentPage('home')} className="hover:text-white transition-colors">Home</button></li>
                <li><button onClick={() => setCurrentPage('services')} className="hover:text-white transition-colors">Services</button></li>
                <li><button onClick={() => setCurrentPage('products')} className="hover:text-white transition-colors">Products</button></li>
                <li><button onClick={() => setCurrentPage('contact')} className="hover:text-white transition-colors">Contact</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-green-200">
                <li>123 Herbal Lane</li>
                <li>Nature City, NC 12345</li>
                <li>+1 (555) 123-4567</li>
                <li>info@theherbalworld.com</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Newsletter</h4>
              <p className="text-green-200 mb-4">Subscribe for wellness tips and exclusive offers</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="flex-1 px-4 py-2 rounded-l-lg text-gray-800 focus:outline-none"
                />
                <button className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-r-lg font-bold transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-green-700 mt-8 pt-8 text-center text-green-300">
            <p>&copy; 2024 The Herbal World. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}