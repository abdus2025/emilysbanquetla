// app/admin/categories/view/[id]/page.tsx
'use client';
import Image from 'next/image';
import React from 'react';
import { useRouter, useParams } from 'next/navigation';
import AdminSidebar from '@/components/AdminSidebar';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';

interface Category {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  isActive: boolean;
}

const mockCategories: Category[] = [
  {
    id: 1,
    title: 'Weddings',
    description: 'Elegant and timeless celebrations for your special day',
    imageUrl: '/images/categories/wedding.jpg',
    isActive: true,
  },
  // Add others as needed
];

const CategoryViewPage = () => {
  const router = useRouter();
  const params = useParams();
  const id = Number(params.id);
  const category = mockCategories.find(c => c.id === id);

  if (!category) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <AdminSidebar />
        <div className="flex-1 lg:ml-64 p-6 text-center text-xl text-gray-600">Category not found.</div>
      </div>
    );
  }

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
                <h1 className="text-2xl font-bold text-gray-900">Category Details</h1>
                <p className="text-sm text-gray-600">{category.title}</p>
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
          <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
            <Image src={category.imageUrl} alt={category.title} unoptimized width={400} height={224} className="w-full h-96 object-cover" />
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-4xl font-bold text-gray-900">{category.title}</h2>
                <span className={`px-5 py-2 rounded-full text-sm font-bold ${category.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                  {category.isActive ? 'Active' : 'Hidden'}
                </span>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">{category.description}</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CategoryViewPage;