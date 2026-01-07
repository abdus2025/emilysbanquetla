"use client";

import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import CommonBanner from '@/components/CommonBanner';

interface FAQ {
  _id?: string;
  id?: string;
  question: string;
  answer: string;
  order: number;
  isActive: boolean;
  category?: string;
}

const FAQSection: React.FC = () => {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First FAQ open by default

  useEffect(() => {
    fetchFAQs();
  }, []);

  const fetchFAQs = async () => {
    try {
      setLoading(true);
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
      const res = await fetch(`${backendUrl}/api/faqs`);
      
      if (!res.ok) {
        throw new Error('Failed to fetch FAQs');
      }
      
      const json = await res.json();
      const items = (json.data || [])
        .filter((f: FAQ) => f.isActive) // Only show active FAQs
        .map((f: any) => ({ ...f, id: f._id || f.id }))
        .sort((a: FAQ, b: FAQ) => a.order - b.order);
      
      setFaqs(items);
      setError('');
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Failed to load FAQs');
      setFaqs([]);
    } finally {
      setLoading(false);
    }
  };

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (loading) {
    return (
      <section className="relative py-20 px-4 bg-gradient-to-br from-white via-pink-50 to-purple-50 overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="relative py-20 px-4 bg-gradient-to-br from-white via-pink-50 to-purple-50 overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">
            <p className="text-red-600 text-lg">{error}</p>
          </div>
        </div>
      </section>
    );
  }

  if (faqs.length === 0) {
    return (
      <section className="relative py-20 px-4 bg-gradient-to-br from-white via-pink-50 to-purple-50 overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No FAQs available at the moment.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <CommonBanner
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about our services and events"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQs", href: "/faqs" }
        ]}
        height="medium"
      />
    <section className="relative py-20 px-4 bg-gradient-to-br from-white via-pink-50 to-purple-50 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-10 right-10 opacity-20 pointer-events-none">
        <svg width="150" height="150" viewBox="0 0 150 150" fill="none">
          <circle cx="75" cy="75" r="60" fill="#FFC0CB"/>
          <circle cx="75" cy="75" r="40" fill="#FFB6C1"/>
        </svg>
      </div>

      <div className="absolute bottom-10 left-10 opacity-20 pointer-events-none">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <ellipse cx="60" cy="60" rx="50" ry="40" fill="#DDA0DD" transform="rotate(45 60 60)"/>
        </svg>
      </div>

      <div className="absolute top-1/2 right-5 opacity-30 pointer-events-none animate-float">
        <svg width="80" height="100" viewBox="0 0 80 100" fill="none">
          <ellipse cx="40" cy="30" rx="25" ry="35" fill="#FFB6C1" transform="rotate(-20 40 30)"/>
          <ellipse cx="40" cy="70" rx="20" ry="30" fill="#FFC0CB" transform="rotate(20 40 70)"/>
        </svg>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Header */}
       
        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={faq.id || index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
              style={{
                animation: `slideUp 0.6s ease-out ${index * 0.1}s both`
              }}
            >
              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors duration-200"
              >
                <div className="flex-1 pr-8">
                  <h3 className="text-lg md:text-xl font-medium text-gray-800">
                    {faq.question}
                  </h3>
                </div>

                {/* Decorative Divider with Ring Icon */}
                <div className="flex items-center gap-4">
                  <div className="hidden md:flex items-center gap-2">
                    {/* Left Flourish */}
                    <svg width="40" height="20" viewBox="0 0 40 20" fill="none" className="opacity-40">
                      <path d="M 0 10 Q 10 5 20 10" stroke="#EC4899" strokeWidth="1.5" fill="none"/>
                    </svg>

                    {/* Ring Icon */}
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-60">
                      <circle cx="12" cy="12" r="8" stroke="#EC4899" strokeWidth="1.5"/>
                      <circle cx="12" cy="12" r="5" stroke="#F472B6" strokeWidth="1.5"/>
                    </svg>

                    {/* Right Flourish */}
                    <svg width="40" height="20" viewBox="0 0 40 20" fill="none" className="opacity-40">
                      <path d="M 20 10 Q 30 5 40 10" stroke="#EC4899" strokeWidth="1.5" fill="none"/>
                    </svg>
                  </div>

                  {/* Expand/Collapse Icon */}
                  {openIndex === index ? (
                    <ChevronUp className="w-6 h-6 text-pink-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  )}
                </div>
              </button>

              {/* Answer */}
              <div
                className={`transition-all duration-500 ease-in-out ${
                  openIndex === index
                    ? 'max-h-[1000px] opacity-100'
                    : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-8 pb-6">
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-gray-600 leading-relaxed text-base whitespace-pre-line">
                      {faq.answer}
                    </p>
                  </div>

                  {/* Collapse Button */}
                  {openIndex === index && (
                    <div className="mt-6 text-center">
                      <button
                        onClick={() => setOpenIndex(null)}
                        className="inline-flex items-center gap-2 text-pink-600 hover:text-pink-700 font-medium text-sm transition-colors"
                      >
                        <ChevronUp className="w-4 h-4" />
                        <span>Collapse</span>
                        <ChevronUp className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-fade-in-delayed">
          <p className="text-gray-600 text-lg mb-6">
            Still have questions? We're here to help!
          </p>
          <button className="inline-flex items-center gap-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-12 py-4 rounded-full font-semibold shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:from-pink-600 hover:to-purple-700">
            Contact Us
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-fade-in-delayed {
          animation: fadeIn 1s ease-out 0.5s both;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
    </>
  );
};

export default FAQSection;