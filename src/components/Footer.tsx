import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Mail, MessageCircle } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useStories } from '../hooks/useStories';

export default function Footer() {
  const { theme } = useTheme();
  const { categories } = useStories();
  
  return (
    <footer className={`border-t mt-20 transition-all duration-300 ${
      theme === 'dark' 
        ? 'bg-dark-900 border-dark-800' 
        : 'bg-gray-50 border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="text-xl font-bold">
                <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>Bangla</span><span className="text-primary-500">-Golpo</span>
              </div>
            </div>
            <p className={`text-sm mb-4 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              প্রতিটি বাঙালী পাঠকের হৃদয় ছুঁয়ে যাওয়া গল্পের সংগ্রহ। আমাদের সাহিত্য আপনার স্বপ্নের জগত, অনুভূতিগুলো এবং ভাবনার দীপিত করুন।
            </p>
            <div className="flex space-x-3">
              <a href="https://fb.com/mahean" target="_blank" rel="noopener noreferrer" className={`transition-colors ${
                theme === 'dark' 
                  ? 'text-gray-400 hover:text-primary-500' 
                  : 'text-gray-600 hover:text-primary-600'
              }`}>
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://wa.me/8801234567890" target="_blank" rel="noopener noreferrer" className={`transition-colors ${
                theme === 'dark' 
                  ? 'text-gray-400 hover:text-primary-500' 
                  : 'text-gray-600 hover:text-primary-600'
              }`}>
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="mailto:contact@bangla-golpo.com" className={`transition-colors ${
                theme === 'dark' 
                  ? 'text-gray-400 hover:text-primary-500' 
                  : 'text-gray-600 hover:text-primary-600'
              }`}>
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`font-semibold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className={`text-sm transition-colors ${
                  theme === 'dark' 
                    ? 'text-gray-400 hover:text-primary-500' 
                    : 'text-gray-600 hover:text-primary-600'
                }`}>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/terms" className={`text-sm transition-colors ${
                  theme === 'dark' 
                    ? 'text-gray-400 hover:text-primary-500' 
                    : 'text-gray-600 hover:text-primary-600'
                }`}>
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/privacy" className={`text-sm transition-colors ${
                  theme === 'dark' 
                    ? 'text-gray-400 hover:text-primary-500' 
                    : 'text-gray-600 hover:text-primary-600'
                }`}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/contact" className={`text-sm transition-colors ${
                  theme === 'dark' 
                    ? 'text-gray-400 hover:text-primary-500' 
                    : 'text-gray-600 hover:text-primary-600'
                }`}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className={`font-semibold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>Categories</h3>
            <ul className="space-y-2">
              {categories.slice(0, 6).map((category) => (
                <li key={category.id}>
                  <Link 
                    to={`/series?category=${category.id}`} 
                    className={`text-sm transition-colors ${
                      theme === 'dark' 
                        ? 'text-gray-400 hover:text-primary-500' 
                        : 'text-gray-600 hover:text-primary-600'
                    }`}
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={`border-t mt-8 pt-8 text-center ${
          theme === 'dark' ? 'border-dark-800' : 'border-gray-200'
        }`}>
          <p className={`text-sm ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            © Made by <a href="https://mroppy.xyz/" target="_blank" rel="noopener noreferrer" className="hover:text-primary-500 transition-colors">MR. OPPY</a> - সকল অধিকার সংরক্ষিত
          </p>
        </div>
      </div>
    </footer>
  );
}