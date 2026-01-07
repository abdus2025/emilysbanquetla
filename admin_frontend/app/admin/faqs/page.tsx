'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from '@/components/AdminSidebar';
import {
  Search,
  Plus,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  GripVertical,
  CheckCircle,
} from 'lucide-react';

interface FAQ {
  _id?: string;
  id?: string;
  question: string;
  answer: string;
  order: number;
  isActive: boolean;
  category?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  seoH1?: string;
  seoH2?: string;
}

const AdminFAQs = () => {
  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    question: '',
    answer: '',
    order: 0,
    isActive: true,
    category: 'General',
    metaTitle: '',
    metaDescription: '',
    metaKeywords: '',
    seoH1: '',
    seoH2: '',
  });

  // Fetch FAQs on mount
  useEffect(() => {
    fetchFAQs();
  }, []);

  const fetchFAQs = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/faqs');
      if (!res.ok) throw new Error('Failed to fetch FAQs');
      const json = await res.json();
      const items = (json.data || []).map((f: any) => ({ ...f, id: f._id || f.id }));

      // ✅ Properly typed sort callback
      setFaqs(items.sort((a: FAQ, b: FAQ) => a.order - b.order));

      setError('');
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Failed to load FAQs');
      setFaqs([]);
    } finally {
      setLoading(false);
    }
  };

  // Filter FAQs
  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filteredFaqs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentFaqs = filteredFaqs.slice(startIndex, endIndex);

  const handleAddOrUpdate = async () => {
    if (!formData.question.trim() || !formData.answer.trim()) {
      alert('Please fill in both question and answer');
      return;
    }

    try {
      const url = editingId ? `/api/faqs?id=${editingId}` : '/api/faqs';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`API error: ${res.status} – ${errText}`);
      }

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);

      setFormData({
        question: '',
        answer: '',
        order: 0,
        isActive: true,
        category: 'General',
        metaTitle: '',
        metaDescription: '',
        metaKeywords: '',
        seoH1: '',
        seoH2: '',
      });
      setEditingId(null);
      setIsAdding(false);
      await fetchFAQs();
    } catch (err) {
      console.error('Save error:', err);
      alert('Failed to save FAQ');
    }
  };

  const handleEdit = (faq: FAQ) => {
    setFormData({
      question: faq.question || '',
      answer: faq.answer || '',
      order: faq.order || 0,
      isActive: faq.isActive ?? true,
      category: faq.category || 'General',
      metaTitle: faq.metaTitle || '',
      metaDescription: faq.metaDescription || '',
      metaKeywords: faq.metaKeywords || '',
      seoH1: faq.seoH1 || '',
      seoH2: faq.seoH2 || '',
    });
    setEditingId(faq.id || null);
    setIsAdding(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string | undefined) => {
    if (!id) return;
    if (!window.confirm('Are you sure you want to delete this FAQ?')) return;

    try {
      const res = await fetch(`/api/faqs?id=${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      setFaqs((prev) => prev.filter((f) => f.id !== id));
    } catch (err) {
      console.error('Delete error:', err);
      alert('Failed to delete FAQ');
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({
      question: '',
      answer: '',
      order: 0,
      isActive: true,
      category: 'General',
      metaTitle: '',
      metaDescription: '',
      metaKeywords: '',
      seoH1: '',
      seoH2: '',
    });
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />

      <div className="flex-1 lg:ml-64">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">FAQs Management</h1>
                <p className="text-sm text-gray-600 mt-1">
                  Add, edit, and manage frequently asked questions
                </p>
              </div>
              {!isAdding && (
                <button
                  onClick={() => setIsAdding(true)}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#ac6f07] to-[#8d5a06] text-white rounded-xl font-bold hover:shadow-lg transition-all duration-300"
                >
                  <Plus className="w-5 h-5" />
                  Add New FAQ
                </button>
              )}
            </div>
          </div>
        </header>

        <main className="p-6">
          {/* Success Message */}
          {saveSuccess && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <p className="text-green-700 font-medium">FAQ saved successfully!</p>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#ac6f07]"></div>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-red-700 font-medium">{error}</p>
            </div>
          )}

          {/* Add/Edit Form */}
          {isAdding && !loading && (
            <div className="bg-white rounded-xl shadow-md border border-gray-100 mb-6">
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  {editingId ? 'Edit FAQ' : 'Add New FAQ'}
                </h2>
                <div className="space-y-6">
                  {/* Basic Fields */}
                  <div className="pb-6 border-b border-gray-200">
                    <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">
                      Basic Information
                    </h3>
                    <div className="space-y-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Question *</label>
                        <input
                          type="text"
                          value={formData.question}
                          onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                          placeholder="e.g., How far in advance should I book?"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl text-black focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Answer *</label>
                        <textarea
                          rows={6}
                          value={formData.answer}
                          onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                          placeholder="Provide a clear and helpful answer..."
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl text-black focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent resize-none"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                          <input
                            type="text"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            placeholder="e.g., General"
                            className="w-full px-4 py-3 border border-gray-300 text-black rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent"
                          />
                        </div> */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Order</label>
                          <input
                            type="number"
                            value={formData.order}
                            onChange={(e) =>
                              setFormData({ ...formData, order: parseInt(e.target.value) || 0 })
                            }
                            className="w-full px-4 py-3 border border-gray-300 text-black rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent"
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="isActive"
                          checked={formData.isActive}
                          onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                          className="w-4 h-4 rounded border-gray-300 accent-[#ac6f07] cursor-pointer"
                        />
                        <label htmlFor="isActive" className="text-sm font-medium text-gray-700 cursor-pointer">
                          Active
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* SEO Fields */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">
                      SEO Settings
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Meta Title</label>
                        <input
                          type="text"
                          value={formData.metaTitle}
                          onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                          placeholder="SEO meta title (50-60 chars)"
                          maxLength={60}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl text-black focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-sm"
                        />
                        <p className="text-xs text-gray-500 mt-1">{formData.metaTitle.length}/60</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Meta Description
                        </label>
                        <textarea
                          rows={2}
                          value={formData.metaDescription}
                          onChange={(e) =>
                            setFormData({ ...formData, metaDescription: e.target.value })
                          }
                          placeholder="SEO meta description (150-160 chars)"
                          maxLength={160}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl text-black focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent resize-none text-sm"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          {formData.metaDescription.length}/160
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Meta Keywords
                        </label>
                        <input
                          type="text"
                          value={formData.metaKeywords}
                          onChange={(e) => setFormData({ ...formData, metaKeywords: e.target.value })}
                          placeholder="Keywords separated by commas"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl text-black focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-sm"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SEO H1</label>
                          <input
                            type="text"
                            value={formData.seoH1}
                            onChange={(e) => setFormData({ ...formData, seoH1: e.target.value })}
                            placeholder="Primary heading"
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl text-black focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">SEO H2</label>
                          <input
                            type="text"
                            value={formData.seoH2}
                            onChange={(e) => setFormData({ ...formData, seoH2: e.target.value })}
                            placeholder="Secondary heading"
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl text-black focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-sm"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4 border-t border-gray-200">
                    <button
                      onClick={handleAddOrUpdate}
                      className="px-6 py-3 bg-gradient-to-r from-[#ac6f07] to-[#8d5a06] text-white rounded-xl font-bold hover:shadow-lg transition-all"
                    >
                      {editingId ? 'Update FAQ' : 'Add FAQ'}
                    </button>
                    <button
                      onClick={handleCancel}
                      className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-300 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Search Bar */}
          {!loading && (
            <div className="bg-white rounded-xl shadow-md border border-gray-100 mb-6">
              <div className="p-6">
                <div className="relative max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search FAQs by question or answer..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          )}

          {/* FAQ List Table */}
          {!loading && (
            <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Order
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Question
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Answer Preview
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {currentFaqs.length > 0 ? (
                      currentFaqs.map((faq) => (
                        <tr key={faq.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <GripVertical className="w-5 h-5 text-gray-400 cursor-move" />
                              <span className="text-sm font-medium text-gray-900">#{faq.order || 0}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm font-semibold text-gray-900 max-w-md">{faq.question}</p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm text-gray-600 line-clamp-2 max-w-xl">{faq.answer}</p>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                                faq.isActive
                                  ? 'bg-green-100 text-green-700'
                                  : 'bg-gray-100 text-gray-600'
                              }`}
                            >
                              {faq.isActive ? 'Active' : 'Inactive'}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <button
                                onClick={() => handleEdit(faq)}
                                title="Edit"
                                className="p-2 hover:bg-green-50 rounded-lg text-green-600 transition-colors"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDelete(faq.id)}
                                title="Delete"
                                className="p-2 hover:bg-red-50 rounded-lg text-red-600 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-gray-500 text-sm">
                          No FAQs found. {filteredFaqs.length === 0 && searchTerm && 'Try adjusting your search.'}
                          {!searchTerm && !isAdding && " Click 'Add New FAQ' to get started."}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-sm text-gray-600">
                      Showing {startIndex + 1} to {Math.min(endIndex, filteredFaqs.length)} of{' '}
                      {filteredFaqs.length} FAQs
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>

                      {Array.from({ length: totalPages }, (_, i) => (
                        <button
                          key={i + 1}
                          onClick={() => setCurrentPage(i + 1)}
                          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                            currentPage === i + 1
                              ? 'bg-[#ac6f07] text-white'
                              : 'border border-gray-300 hover:bg-gray-100'
                          }`}
                        >
                          {i + 1}
                        </button>
                      ))}

                      <button
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminFAQs;