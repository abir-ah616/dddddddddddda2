import React from 'react';
import { Mail, MessageCircle, Facebook, Send, CheckCircle, AlertCircle, User, AtSign, FileText } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export default function ContactPage() {
  const { theme } = useTheme();
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitStatus, setSubmitStatus] = React.useState<'idle' | 'success' | 'error'>('idle');
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  // Update document title
  React.useEffect(() => {
    document.title = 'যোগাযোগ | Bangla-Golpo';
  }, []);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'নাম আবশ্যক';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'ইমেইল আবশ্যক';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'সঠিক ইমেইল ঠিকানা দিন';
    }
    
    if (!formData.subject.trim()) {
      newErrors.subject = 'বিষয় আবশ্যক';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'বার্তা আবশ্যক';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'বার্তা কমপক্ষে ১০ অক্ষরের হতে হবে';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            যোগাযোগ
          </h1>
          <p className={`text-lg max-w-3xl mx-auto ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            আমাদের সাথে যোগাযোগ করুন। আমরা আপনার মতামত এবং প্রশ্নের অপেক্ষায় রয়েছি।
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Email */}
          <div className={`rounded-2xl p-8 text-center border transition-all duration-300 hover:shadow-xl ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700 hover:bg-dark-700' 
              : 'bg-white border-gray-200 shadow-lg hover:shadow-2xl'
          }`}>
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-primary-500/20">
                <Mail className="w-8 h-8 text-primary-500" />
              </div>
            </div>
            <h3 className={`text-xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              ইমেইল
            </h3>
            <p className={`mb-6 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              আমাদের ইমেইলে লিখুন
            </p>
            <a
              href="mailto:contact@bangla-golpo.com"
              className={`inline-flex items-center space-x-2 font-medium transition-colors ${
                theme === 'dark'
                  ? 'text-primary-400 hover:text-primary-300'
                  : 'text-primary-600 hover:text-primary-500'
              }`}
            >
              <Mail className="w-4 h-4" />
              <span>contact@bangla-golpo.com</span>
            </a>
          </div>

          {/* Facebook */}
          <div className={`rounded-2xl p-8 text-center border transition-all duration-300 hover:shadow-xl ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700 hover:bg-dark-700' 
              : 'bg-white border-gray-200 shadow-lg hover:shadow-2xl'
          }`}>
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-blue-500/20">
                <Facebook className="w-8 h-8 text-blue-500" />
              </div>
            </div>
            <h3 className={`text-xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              ফেসবুক
            </h3>
            <p className={`mb-6 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              আমাদের ফেসবুক পেজে মেসেজ করুন
            </p>
            <a
              href="https://fb.com/mahean"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-blue-500 hover:text-blue-400 font-medium transition-colors"
            >
              <Facebook className="w-4 h-4" />
              <span>fb.com/mahean</span>
            </a>
          </div>

          {/* WhatsApp */}
          <div className={`rounded-2xl p-8 text-center border transition-all duration-300 hover:shadow-xl ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700 hover:bg-dark-700' 
              : 'bg-white border-gray-200 shadow-lg hover:shadow-2xl'
          }`}>
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-full bg-green-500/20">
                <MessageCircle className="w-8 h-8 text-green-500" />
              </div>
            </div>
            <h3 className={`text-xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              হোয়াটসঅ্যাপ
            </h3>
            <p className={`mb-6 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              হোয়াটসঅ্যাপে মেসেজ করুন
            </p>
            <a
              href="https://wa.me/8801234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-green-500 hover:text-green-400 font-medium transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>+880 1234-567890</span>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className={`rounded-2xl p-8 mb-12 border transition-all duration-300 ${
          theme === 'dark' 
            ? 'bg-dark-800 border-dark-700' 
            : 'bg-white border-gray-200 shadow-lg'
        }`}>
          <div className="text-center mb-8">
            <h2 className={`text-2xl md:text-3xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              আমাদের সাথে যোগাযোগ করুন
            </h2>
            <p className={`${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              আপনার মতামত, প্রশ্ন বা পরামর্শ আমাদের কাছে পাঠান
            </p>
          </div>

          {/* Success Message */}
          {submitStatus === 'success' && (
            <div className="mb-6 p-4 rounded-lg bg-green-500/10 border border-green-500/20 animate-fadeInUp">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <p className="text-green-500 font-medium">
                  ধন্যবাদ! আপনার বার্তা পাঠানো হয়েছে।
                </p>
              </div>
            </div>
          )}

          {/* Error Message */}
          {submitStatus === 'error' && (
            <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 animate-fadeInUp">
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-5 h-5 text-red-500" />
                <p className="text-red-500 font-medium">
                  দুঃখিত! বার্তা পাঠাতে সমস্যা হয়েছে। আবার চেষ্টা করুন।
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name Field */}
              <div className="space-y-2">
                <label className={`block text-sm font-medium ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  নাম *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full pl-10 pr-4 py-3 rounded-lg border transition-all duration-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 ${
                      errors.name
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : theme === 'dark'
                        ? 'bg-dark-700 text-white placeholder-gray-400 border-dark-600'
                        : 'bg-white text-gray-900 placeholder-gray-500 border-gray-300'
                    }`}
                    placeholder="আপনার নাম লিখুন"
                  />
                </div>
                {errors.name && (
                  <p className="text-red-500 text-sm animate-fadeInUp">{errors.name}</p>
                )}
              </div>

              {/* Email Field */}
              <div className="space-y-2">
                <label className={`block text-sm font-medium ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  ইমেইল *
                </label>
                <div className="relative">
                  <AtSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full pl-10 pr-4 py-3 rounded-lg border transition-all duration-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 ${
                      errors.email
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                        : theme === 'dark'
                        ? 'bg-dark-700 text-white placeholder-gray-400 border-dark-600'
                        : 'bg-white text-gray-900 placeholder-gray-500 border-gray-300'
                    }`}
                    placeholder="আপনার ইমেইল ঠিকানা"
                  />
                </div>
                {errors.email && (
                  <p className="text-red-500 text-sm animate-fadeInUp">{errors.email}</p>
                )}
              </div>
            </div>

            {/* Subject Field */}
            <div className="space-y-2">
              <label className={`block text-sm font-medium ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                বিষয় *
              </label>
              <div className="relative">
                <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className={`w-full pl-10 pr-4 py-3 rounded-lg border transition-all duration-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 ${
                    errors.subject
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                      : theme === 'dark'
                      ? 'bg-dark-700 text-white placeholder-gray-400 border-dark-600'
                      : 'bg-white text-gray-900 placeholder-gray-500 border-gray-300'
                  }`}
                  placeholder="বার্তার বিষয়"
                />
              </div>
              {errors.subject && (
                <p className="text-red-500 text-sm animate-fadeInUp">{errors.subject}</p>
              )}
            </div>

            {/* Message Field */}
            <div className="space-y-2">
              <label className={`block text-sm font-medium ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                বার্তা *
              </label>
              <div className="relative">
                <MessageCircle className="absolute left-3 top-4 w-5 h-5 text-gray-400" />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={6}
                  className={`w-full pl-10 pr-4 py-3 rounded-lg border transition-all duration-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 resize-none ${
                    errors.message
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                      : theme === 'dark'
                      ? 'bg-dark-700 text-white placeholder-gray-400 border-dark-600'
                      : 'bg-white text-gray-900 placeholder-gray-500 border-gray-300'
                  }`}
                  placeholder="আপনার বার্তা বিস্তারিত লিখুন..."
                />
              </div>
              {errors.message && (
                <p className="text-red-500 text-sm animate-fadeInUp">{errors.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex justify-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`inline-flex items-center space-x-2 px-8 py-4 rounded-lg font-semibold transition-all duration-200 transform hover:-translate-y-1 hover:shadow-xl disabled:transform-none disabled:cursor-not-allowed ${
                  isSubmitting
                    ? 'bg-primary-400 cursor-not-allowed'
                    : 'bg-primary-500 hover:bg-primary-600'
                } text-white`}
              >
                {isSubmitting ? (
                  <>
                    <div className="loading-dots">
                      <div></div>
                      <div></div>
                      <div></div>
                      <div></div>
                    </div>
                    <span>পাঠানো হচ্ছে...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>বার্তা পাঠান</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Additional Information */}
        <div className={`rounded-2xl p-8 border transition-all duration-300 ${
          theme === 'dark' 
            ? 'bg-dark-800 border-dark-700' 
            : 'bg-white border-gray-200 shadow-lg'
        }`}>
          <h2 className={`text-2xl font-bold mb-6 text-center ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            আমাদের সাথে যোগাযোগ করুন
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className={`text-lg font-semibold mb-4 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                সাধারণ প্রশ্ন
              </h3>
              <ul className={`space-y-2 ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                <li>• ওয়েবসাইট ব্যবহার সম্পর্কে</li>
                <li>• গল্প পড়া এবং লেখা সম্পর্কে</li>
                <li>• অ্যাকাউন্ট সমস্যা</li>
                <li>• প্রযুক্তিগত সহায়তা</li>
              </ul>
            </div>
            
            <div>
              <h3 className={`text-lg font-semibold mb-4 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                ব্যবসায়িক যোগাযোগ
              </h3>
              <ul className={`space-y-2 ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                <li>• সহযোগিতার প্রস্তাব</li>
                <li>• বিজ্ঞাপন এবং স্পনসরশিপ</li>
                <li>• মিডিয়া এবং প্রেস</li>
                <li>• অন্যান্য ব্যবসায়িক বিষয়</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <p className={`${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              আমরা সাধারণত ২৪ ঘন্টার মধ্যে উত্তর দেওয়ার চেষ্টা করি।
            </p>
          </div>
        </div>

        {/* FAQ Section */}
        <div className={`rounded-2xl p-8 mt-8 border transition-all duration-300 ${
          theme === 'dark' 
            ? 'bg-dark-800 border-dark-700' 
            : 'bg-white border-gray-200 shadow-lg'
        }`}>
          <h2 className={`text-2xl font-bold mb-6 text-center ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            প্রায়শই জিজ্ঞাসিত প্রশ্ন
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className={`text-lg font-semibold mb-2 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                কীভাবে গল্প পড়বো?
              </h3>
              <p className={`${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                আমাদের ওয়েবসাইটে গিয়ে "সিরিজ" পেজে ক্লিক করুন। সেখানে সব গল্প পাবেন।
              </p>
            </div>
            
            <div>
              <h3 className={`text-lg font-semibold mb-2 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                গল্প লেখার জন্য কী করতে হবে?
              </h3>
              <p className={`${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                আমাদের ফেসবুক পেজে যোগাযোগ করুন। আমরা আপনাকে গল্প লেখার প্রক্রিয়া জানিয়ে দেব।
              </p>
            </div>
            
            <div>
              <h3 className={`text-lg font-semibold mb-2 ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                ওয়েবসাইট ব্যবহার কি বিনামূল্যে?
              </h3>
              <p className={`${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                হ্যাঁ, আমাদের সকল সেবা সম্পূর্ণ বিনামূল্যে।
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}