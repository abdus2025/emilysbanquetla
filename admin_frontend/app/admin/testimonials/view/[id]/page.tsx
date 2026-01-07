'use client';

import React from 'react';
import { useRouter, useParams } from 'next/navigation';
import AdminSidebar from '@/components/AdminSidebar';
import { ArrowLeft, Star, Edit, Trash2 } from 'lucide-react';

interface Testimonial {
  id: number;
  clientName: string;
  eventType: string;
  rating: number;
  message: string;
  isActive: boolean;
  createdAt: string;
}

const mockTestimonials: Testimonial[] = [
  {
    id: 1,
    clientName: 'John & Sarah Smith',
    eventType: 'Wedding',
    rating: 5,
    message: 'Absolutely stunning venue and flawless service! Our wedding was a dream come true thanks to the amazing team. From planning to execution, everything was perfect.',
    isActive: true,
    createdAt: '2025-11-20',
  },
  // ... others
];

const TestimonialViewPage = () => {
  const router = useRouter();
  const params = useParams();
  const id = Number(params.id);
  const testimonial = mockTestimonials.find(t => t.id === id);

  if (!testimonial) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <AdminSidebar />
        <div className="flex-1 lg:ml-64 flex items-center justify-center">
          <p className="text-xl text-gray-600">Testimonial not found.</p>
        </div>
      </div>
    );
  }

  const renderStars = (rating: number) => (
    <div className="flex gap-1">
      {[1,2,3,4,5].map(i => (
        <Star key={i} className={`w-6 h-6 ${i <= rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} />
      ))}
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="flex-1 lg:ml-64">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => router.back()} className="p-2 hover:bg-gray-100 rounded-lg">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Testimonial Details</h1>
                <p className="text-sm text-gray-600">From {testimonial.clientName} • {testimonial.createdAt}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="px-5 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 flex items-center gap-2">
                <Edit className="w-4 h-4" />
                Edit
              </button>
              <button className="px-5 py-3 bg-red-100 text-red-700 rounded-xl font-semibold hover:bg-red-200 flex items-center gap-2">
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          </div>
        </header>

        <main className="p-6 max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{testimonial.clientName}</h2>
              <p className="text-lg text-[#ac6f07] font-medium">{testimonial.eventType}</p>
              <div className="mt-4">{renderStars(testimonial.rating)}</div>
            </div>

            <div className="border-t pt-8">
              <p className="text-lg text-gray-700 leading-relaxed italic">"{testimonial.message}"</p>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <span className="text-sm text-gray-600">Status:</span>
              <span className={`px-4 py-2 rounded-full text-sm font-bold ${testimonial.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                {testimonial.isActive ? 'Visible on Site' : 'Hidden'}
              </span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default TestimonialViewPage;