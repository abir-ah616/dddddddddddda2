import React from 'react';
import { Shield, Eye, Lock, Database, UserCheck } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export default function PrivacyPage() {
  const { theme } = useTheme();

  // Update document title
  React.useEffect(() => {
    document.title = 'গোপনীয়তা নীতি | Bangla-Golpo';
  }, []);

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className={`p-4 rounded-full ${
              theme === 'dark' ? 'bg-dark-800' : 'bg-gray-100'
            }`}>
              <Shield className="w-8 h-8 text-primary-500" />
            </div>
          </div>
          <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            Privacy Policy
          </h1>
          <p className={`text-lg max-w-3xl mx-auto ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            আপনার ব্যক্তিগত তথ্যের নিরাপত্তা আমাদের অগ্রাধিকার
          </p>
        </div>

        <div className="space-y-8">
          {/* Information Collection */}
          <div className={`rounded-2xl p-8 border transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700' 
              : 'bg-white border-gray-200 shadow-lg'
          }`}>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 rounded-full bg-primary-500/20">
                <Database className="w-5 h-5 text-primary-500" />
              </div>
              <h2 className={`text-2xl font-bold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                ১. তথ্য সংগ্রহ
              </h2>
            </div>
            <div className={`space-y-4 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <p>আমরা নিম্নলিখিত ধরনের তথ্য সংগ্রহ করি:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong>ব্যক্তিগত তথ্য:</strong> নাম, ইমেইল ঠিকানা (যদি আপনি নিবন্ধন করেন)</li>
                <li><strong>ব্যবহারের তথ্য:</strong> আপনি কোন পৃষ্ঠা দেখেন, কতক্ষণ থাকেন</li>
                <li><strong>ডিভাইসের তথ্য:</strong> ব্রাউজার, অপারেটিং সিস্টেম, IP ঠিকানা</li>
                <li><strong>কুকিজ:</strong> ওয়েবসাইটের কার্যকারিতা উন্নত করতে</li>
              </ul>
            </div>
          </div>

          {/* Information Usage */}
          <div className={`rounded-2xl p-8 border transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700' 
              : 'bg-white border-gray-200 shadow-lg'
          }`}>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 rounded-full bg-primary-500/20">
                <Eye className="w-5 h-5 text-primary-500" />
              </div>
              <h2 className={`text-2xl font-bold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                ২. তথ্যের ব্যবহার
              </h2>
            </div>
            <div className={`space-y-4 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <p>আমরা আপনার তথ্য নিম্নলিখিত উদ্দেশ্যে ব্যবহার করি:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>ওয়েবসাইটের সেবা প্রদান এবং উন্নতি করতে</li>
                <li>আপনার অ্যাকাউন্ট পরিচালনা করতে</li>
                <li>নিরাপত্তা এবং জালিয়াতি প্রতিরোধে</li>
                <li>ব্যবহারকারীর অভিজ্ঞতা উন্নত করতে</li>
                <li>প্রয়োজনীয় বিজ্ঞপ্তি পাঠাতে</li>
              </ul>
            </div>
          </div>

          {/* Information Sharing */}
          <div className={`rounded-2xl p-8 border transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700' 
              : 'bg-white border-gray-200 shadow-lg'
          }`}>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 rounded-full bg-primary-500/20">
                <UserCheck className="w-5 h-5 text-primary-500" />
              </div>
              <h2 className={`text-2xl font-bold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                ৩. তথ্য শেয়ারিং
              </h2>
            </div>
            <div className={`space-y-4 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <p>আমরা আপনার ব্যক্তিগত তথ্য তৃতীয় পক্ষের সাথে শেয়ার করি না, তবে নিম্নলিখিত ক্ষেত্রে ব্যতিক্রম:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>আইনি বাধ্যবাধকতার কারণে</li>
                <li>আমাদের অধিকার এবং সম্পত্তি রক্ষার জন্য</li>
                <li>জনস্বার্থে নিরাপত্তার জন্য</li>
                <li>আপনার স্পষ্ট সম্মতিতে</li>
              </ul>
            </div>
          </div>

          {/* Data Security */}
          <div className={`rounded-2xl p-8 border transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700' 
              : 'bg-white border-gray-200 shadow-lg'
          }`}>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 rounded-full bg-primary-500/20">
                <Lock className="w-5 h-5 text-primary-500" />
              </div>
              <h2 className={`text-2xl font-bold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                ৪. তথ্যের নিরাপত্তা
              </h2>
            </div>
            <div className={`space-y-4 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <p>আপনার তথ্যের নিরাপত্তার জন্য আমরা নিম্নলিখিত ব্যবস্থা গ্রহণ করি:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>SSL এনক্রিপশন ব্যবহার করি</li>
                <li>নিয়মিত নিরাপত্তা আপডেট করি</li>
                <li>সীমিত অ্যাক্সেস নিয়ন্ত্রণ</li>
                <li>নিয়মিত ব্যাকআপ রাখি</li>
                <li>নিরাপত্তা মনিটরিং করি</li>
              </ul>
            </div>
          </div>

          {/* Cookies */}
          <div className={`rounded-2xl p-8 border transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700' 
              : 'bg-white border-gray-200 shadow-lg'
          }`}>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 rounded-full bg-primary-500/20">
                <Database className="w-5 h-5 text-primary-500" />
              </div>
              <h2 className={`text-2xl font-bold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                ৫. কুকিজ
              </h2>
            </div>
            <p className={`leading-relaxed ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              আমরা আপনার ব্রাউজিং অভিজ্ঞতা উন্নত করতে কুকিজ ব্যবহার করি। কুকিজ হলো ছোট টেক্সট ফাইল 
              যা আপনার ডিভাইসে সংরক্ষিত হয়। আপনি চাইলে আপনার ব্রাউজার সেটিংস থেকে কুকিজ নিষ্ক্রিয় 
              করতে পারেন, তবে এতে ওয়েবসাইটের কিছু কার্যকারিতা প্রভাবিত হতে পারে।
            </p>
          </div>

          {/* Your Rights */}
          <div className={`rounded-2xl p-8 border transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700' 
              : 'bg-white border-gray-200 shadow-lg'
          }`}>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 rounded-full bg-primary-500/20">
                <UserCheck className="w-5 h-5 text-primary-500" />
              </div>
              <h2 className={`text-2xl font-bold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                ৬. আপনার অধিকার
              </h2>
            </div>
            <div className={`space-y-4 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <p>আপনার নিম্নলিখিত অধিকারগুলো রয়েছে:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>আপনার ব্যক্তিগত তথ্য দেখার অধিকার</li>
                <li>ভুল তথ্য সংশোধনের অধিকার</li>
                <li>তথ্য মুছে ফেলার অধিকার</li>
                <li>তথ্য প্রক্রিয়াকরণে আপত্তির অধিকার</li>
                <li>তথ্য স্থানান্তরের অধিকার</li>
              </ul>
            </div>
          </div>

          {/* Policy Changes */}
          <div className={`rounded-2xl p-8 border transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700' 
              : 'bg-white border-gray-200 shadow-lg'
          }`}>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 rounded-full bg-primary-500/20">
                <Shield className="w-5 h-5 text-primary-500" />
              </div>
              <h2 className={`text-2xl font-bold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                ৭. নীতি পরিবর্তন
              </h2>
            </div>
            <p className={`leading-relaxed ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              আমরা সময়ে সময়ে এই গোপনীয়তা নীতি আপডেট করতে পারি। কোনো পরিবর্তন হলে আমরা এই 
              পৃষ্ঠায় তা প্রকাশ করব। গুরুত্বপূর্ণ পরিবর্তনের ক্ষেত্রে আমরা আপনাকে ইমেইলের মাধ্যমে 
              জানাতে পারি।
            </p>
          </div>

          {/* Contact */}
          <div className={`rounded-2xl p-8 border transition-all duration-300 text-center ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700' 
              : 'bg-white border-gray-200 shadow-lg'
          }`}>
            <h2 className={`text-2xl font-bold mb-4 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              যোগাযোগ
            </h2>
            <p className={`leading-relaxed ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              গোপনীয়তা সম্পর্কে কোনো প্রশ্ন বা উদ্বেগ থাকলে আমাদের সাথে যোগাযোগ করুন।
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}