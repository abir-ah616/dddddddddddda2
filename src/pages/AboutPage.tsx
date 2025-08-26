import React from 'react';
import { Heart, BookOpen, Users, Star } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export default function AboutPage() {
  const { theme } = useTheme();

  // Update document title
  React.useEffect(() => {
    document.title = 'আমাদের সম্পর্কে | Bangla-Golpo';
  }, []);

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            আমাদের সম্পর্কে
          </h1>
          <p className={`text-lg max-w-3xl mx-auto ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Bangla-Golpo হলো বাংলা ভাষার গল্প প্রেমীদের জন্য একটি বিশেষ প্ল্যাটফর্ম
          </p>
        </div>

        {/* Mission Section */}
        <div className={`rounded-2xl p-8 mb-12 border transition-all duration-300 ${
          theme === 'dark' 
            ? 'bg-dark-800 border-dark-700' 
            : 'bg-white border-gray-200 shadow-lg'
        }`}>
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 rounded-full bg-primary-500/20">
              <Heart className="w-6 h-6 text-primary-500" />
            </div>
            <h2 className={`text-2xl font-bold ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              আমাদের লক্ষ্য
            </h2>
          </div>
          
          <p className={`text-lg leading-relaxed ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
          }`}>
            আমাদের মূল লক্ষ্য হলো বাংলা ভাষার সাহিত্য এবং গল্পের জগতকে ডিজিটাল প্ল্যাটফর্মে নিয়ে আসা। 
            আমরা চাই প্রতিটি বাঙালি পাঠক এবং লেখক একটি সুন্দর, নিরাপদ এবং সৃজনশীল পরিবেশে তাদের 
            প্রিয় গল্পগুলো পড়তে এবং লিখতে পারেন। আমাদের প্ল্যাটফর্মে রয়েছে বিভিন্ন ধরনের গল্প - 
            রোমান্টিক, থ্রিলার, সামাজিক, হরর এবং আরও অনেক কিছু।
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className={`rounded-2xl p-6 border transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700' 
              : 'bg-white border-gray-200 shadow-lg'
          }`}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 rounded-full bg-primary-500/20">
                <BookOpen className="w-5 h-5 text-primary-500" />
              </div>
              <h3 className={`text-xl font-semibold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                বিশাল গল্পের সংগ্রহ
              </h3>
            </div>
            <p className={`${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              আমাদের প্ল্যাটফর্মে রয়েছে হাজারো গল্প বিভিন্ন ক্যাটেগরি এবং বিষয়ের উপর। 
              প্রতিদিন নতুন নতুন গল্প যোগ হচ্ছে আমাদের সংগ্রহে।
            </p>
          </div>

          <div className={`rounded-2xl p-6 border transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700' 
              : 'bg-white border-gray-200 shadow-lg'
          }`}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 rounded-full bg-primary-500/20">
                <Users className="w-5 h-5 text-primary-500" />
              </div>
              <h3 className={`text-xl font-semibold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                প্রতিভাবান লেখকগণ
              </h3>
            </div>
            <p className={`${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              আমাদের সাথে যুক্ত রয়েছেন অনেক প্রতিভাবান লেখক যারা নিয়মিত অসাধারণ সব গল্প 
              লিখে পাঠকদের মুগ্ধ করে রাখেন।
            </p>
          </div>

          <div className={`rounded-2xl p-6 border transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700' 
              : 'bg-white border-gray-200 shadow-lg'
          }`}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 rounded-full bg-primary-500/20">
                <Star className="w-5 h-5 text-primary-500" />
              </div>
              <h3 className={`text-xl font-semibold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                সহজ ব্যবহার
              </h3>
            </div>
            <p className={`${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              আমাদের ওয়েবসাইট ব্যবহার করা অত্যন্ত সহজ। যে কেউ সহজেই গল্প পড়তে এবং 
              নিজের পছন্দের গল্প খুঁজে নিতে পারেন।
            </p>
          </div>

          <div className={`rounded-2xl p-6 border transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700' 
              : 'bg-white border-gray-200 shadow-lg'
          }`}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 rounded-full bg-primary-500/20">
                <Heart className="w-5 h-5 text-primary-500" />
              </div>
              <h3 className={`text-xl font-semibold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                বিনামূল্যে সেবা
              </h3>
            </div>
            <p className={`${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            }`}>
              আমাদের সকল সেবা সম্পূর্ণ বিনামূল্যে। আপনি যত খুশি গল্প পড়তে পারেন 
              কোনো রকম খরচ ছাড়াই।
            </p>
          </div>
        </div>

        {/* Vision Section */}
        <div className={`rounded-2xl p-8 border transition-all duration-300 ${
          theme === 'dark' 
            ? 'bg-dark-800 border-dark-700' 
            : 'bg-white border-gray-200 shadow-lg'
        }`}>
          <h2 className={`text-2xl font-bold mb-6 text-center ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            আমাদের স্বপ্ন
          </h2>
          
          <p className={`text-lg leading-relaxed text-center max-w-3xl mx-auto ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
          }`}>
            আমরা স্বপ্ন দেখি একটি এমন বাংলাদেশের যেখানে প্রতিটি মানুষ গল্প পড়ার এবং লেখার 
            সুযোগ পাবেন। আমাদের প্ল্যাটফর্ম হবে বাংলা সাহিত্যের একটি বিশাল ভান্ডার যেখানে 
            নতুন এবং পুরাতন সকল প্রজন্মের মানুষ একসাথে গল্পের জগতে বিচরণ করতে পারবেন। 
            আমরা চাই বাংলা ভাষার সাহিত্য বিশ্বব্যাপী পরিচিতি লাভ করুক।
          </p>
        </div>
      </div>
    </div>
  );
}