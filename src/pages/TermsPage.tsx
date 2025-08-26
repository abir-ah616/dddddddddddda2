import React from 'react';
import { Shield, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

export default function TermsPage() {
  const { theme } = useTheme();

  // Update document title
  React.useEffect(() => {
    document.title = 'ব্যবহারের শর্তাবলী | Bangla-Golpo';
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
              <FileText className="w-8 h-8 text-primary-500" />
            </div>
          </div>
          <h1 className={`text-4xl md:text-5xl font-bold mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          }`}>
            ব্যবহারের শর্তাবলী
          </h1>
          <p className={`text-lg max-w-3xl mx-auto ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Bangla-Golpo ব্যবহার করার পূর্বে অনুগ্রহ করে এই শর্তাবলী পড়ুন
          </p>
        </div>

        <div className="space-y-8">
          {/* Acceptance */}
          <div className={`rounded-2xl p-8 border transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700' 
              : 'bg-white border-gray-200 shadow-lg'
          }`}>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 rounded-full bg-primary-500/20">
                <CheckCircle className="w-5 h-5 text-primary-500" />
              </div>
              <h2 className={`text-2xl font-bold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                ১. শর্তাবলী গ্রহণ
              </h2>
            </div>
            <p className={`leading-relaxed ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Bangla-Golpo ওয়েবসাইট ব্যবহার করার মাধ্যমে আপনি এই শর্তাবলী মেনে নিতে সম্মত হচ্ছেন। 
              যদি আপনি এই শর্তাবলীর সাথে একমত না হন, তাহলে অনুগ্রহ করে এই ওয়েবসাইট ব্যবহার করবেন না।
            </p>
          </div>

          {/* User Responsibilities */}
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
                ২. ব্যবহারকারীর দায়িত্ব
              </h2>
            </div>
            <div className={`space-y-4 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <p>আপনি এই ওয়েবসাইট ব্যবহার করার সময় নিম্নলিখিত বিষয়গুলো মেনে চলতে সম্মত হচ্ছেন:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>কোনো অবৈধ, ক্ষতিকর বা আপত্তিজনক কন্টেন্ট পোস্ট করবেন না</li>
                <li>অন্যের কপিরাইট বা বুদ্ধিবৃত্তিক সম্পদের অধিকার লঙ্ঘন করবেন না</li>
                <li>অন্য ব্যবহারকারীদের সাথে সম্মানজনক আচরণ করবেন</li>
                <li>স্প্যাম বা অনাকাঙ্ক্ষিত বিজ্ঞাপন পোস্ট করবেন না</li>
                <li>ওয়েবসাইটের নিরাপত্তা বা কার্যকারিতায় হস্তক্ষেপ করবেন না</li>
              </ul>
            </div>
          </div>

          {/* Content Policy */}
          <div className={`rounded-2xl p-8 border transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700' 
              : 'bg-white border-gray-200 shadow-lg'
          }`}>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 rounded-full bg-primary-500/20">
                <FileText className="w-5 h-5 text-primary-500" />
              </div>
              <h2 className={`text-2xl font-bold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                ৩. কন্টেন্ট নীতি
              </h2>
            </div>
            <div className={`space-y-4 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <p>আমাদের প্ল্যাটফর্মে প্রকাশিত সকল কন্টেন্ট সম্পর্কে:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>আপনার পোস্ট করা কন্টেন্টের জন্য আপনি সম্পূর্ণ দায়ী</li>
                <li>আমরা যেকোনো সময় অনুপযুক্ত কন্টেন্ট সরিয়ে দেওয়ার অধিকার রাখি</li>
                <li>মূল লেখকের অনুমতি ছাড়া অন্যের লেখা কপি করা নিষিদ্ধ</li>
                <li>সকল কন্টেন্ট বাংলাদেশের আইন অনুযায়ী হতে হবে</li>
              </ul>
            </div>
          </div>

          {/* Privacy */}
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
                ৪. গোপনীয়তা
              </h2>
            </div>
            <p className={`leading-relaxed ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              আমরা আপনার ব্যক্তিগত তথ্যের গোপনীয়তা রক্ষায় প্রতিশ্রুতিবদ্ধ। আমাদের গোপনীয়তা নীতি 
              সম্পর্কে বিস্তারিত জানতে আমাদের প্রাইভেসি পলিসি পড়ুন।
            </p>
          </div>

          {/* Disclaimer */}
          <div className={`rounded-2xl p-8 border transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700' 
              : 'bg-white border-gray-200 shadow-lg'
          }`}>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 rounded-full bg-yellow-500/20">
                <AlertCircle className="w-5 h-5 text-yellow-500" />
              </div>
              <h2 className={`text-2xl font-bold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                ৫. দায়বদ্ধতার সীমাবদ্ধতা
              </h2>
            </div>
            <p className={`leading-relaxed ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Bangla-Golpo ওয়েবসাইট "যেমন আছে তেমন" ভিত্তিতে প্রদান করা হয়। আমরা সেবার 
              নিরবচ্ছিন্নতা বা ত্রুটিমুক্ততার কোনো গ্যারান্টি দিই না। ওয়েবসাইট ব্যবহারের ফলে 
              সৃষ্ট কোনো ক্ষতির জন্য আমরা দায়ী নই।
            </p>
          </div>

          {/* Changes */}
          <div className={`rounded-2xl p-8 border transition-all duration-300 ${
            theme === 'dark' 
              ? 'bg-dark-800 border-dark-700' 
              : 'bg-white border-gray-200 shadow-lg'
          }`}>
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-2 rounded-full bg-primary-500/20">
                <FileText className="w-5 h-5 text-primary-500" />
              </div>
              <h2 className={`text-2xl font-bold ${
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                ৬. শর্তাবলী পরিবর্তন
              </h2>
            </div>
            <p className={`leading-relaxed ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              আমরা যেকোনো সময় এই শর্তাবলী পরিবর্তন করার অধিকার রাখি। পরিবর্তনগুলো এই পৃষ্ঠায় 
              প্রকাশ করা হবে। পরিবর্তনের পর ওয়েবসাইট ব্যবহার করার মাধ্যমে আপনি নতুন শর্তাবলী 
              মেনে নিতে সম্মত হবেন।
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
              এই শর্তাবলী সম্পর্কে কোনো প্রশ্ন থাকলে আমাদের সাথে যোগাযোগ করুন।
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}