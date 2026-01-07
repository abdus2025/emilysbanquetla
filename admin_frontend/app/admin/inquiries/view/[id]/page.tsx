'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import AdminSidebar from '@/components/AdminSidebar';
import { ArrowLeft, Calendar, Users, MapPin, Phone, Mail, MessageSquare, Clock, Edit, Trash2, Loader } from 'lucide-react';

interface EnquiryDetails {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  eventDate: string;
  eventType: string;
  venue: string;
  guestCount: number;
  message?: string;
  createdAt: string;
}

const EnquiryViewPage = () => {
  const router = useRouter();
  const params = useParams();
  const [enquiry, setEnquiry] = useState<EnquiryDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEnquiry = async () => {
      try {
        if (!params?.id) {
          setError('No inquiry ID provided');
          setLoading(false);
          return;
        }

        setLoading(true);
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
        const url = `${backendUrl}/api/inquiries/${params.id}`;
        
        console.log('Fetching from:', url);
        
        const response = await fetch(url);
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || `Failed to fetch enquiry (${response.status})`);
        }
        
        const data = await response.json();
        setEnquiry(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching enquiry:', err);
        setError(err instanceof Error ? err.message : 'Failed to load enquiry details');
      } finally {
        setLoading(false);
      }
    };

    fetchEnquiry();
  }, [params?.id]);

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <AdminSidebar />
        <div className="flex-1 lg:ml-64 flex items-center justify-center">
          <div className="text-center">
            <Loader className="w-8 h-8 text-[#ac6f07] animate-spin mx-auto" />
            <p className="mt-3 text-gray-600">Loading enquiry details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !enquiry) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <AdminSidebar />
        <div className="flex-1 lg:ml-64 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900">Enquiry Not Found</h2>
            <p className="mt-2 text-gray-600">{error || 'This enquiry does not exist.'}</p>
            <button
              onClick={() => router.back()}
              className="mt-4 text-[#ac6f07] hover:underline"
            >
              ← Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleEdit = () => {
    router.push(`/admin/inquiries/edit/${enquiry._id}`);
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this enquiry?')) {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/inquiries/${enquiry._id}`,
          { method: 'DELETE' }
        );
        
        if (response.ok) {
          alert('Enquiry deleted successfully!');
          router.push('/admin/inquiries');
        } else {
          alert('Failed to delete enquiry');
        }
      } catch (error) {
        console.error('Error deleting enquiry:', error);
        alert('Error deleting enquiry');
      }
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />

      <div className="flex-1 lg:ml-64">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={handleBack}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Enquiry Details
                  </h1>
                  <p className="text-sm text-gray-600">
                    Submitted on {new Date(enquiry.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
              

                <button
                  onClick={handleDelete}
                  className="flex items-center gap-2 px-5 py-3 bg-red-100 text-red-700 rounded-xl font-semibold hover:bg-red-200 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Client Information */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-wider">
                  Client Information
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#ac6f07] bg-opacity-10 rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5 text-[#ac6f07]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Name</p>
                      <p className="font-semibold text-gray-900">
                        {enquiry.firstName} {enquiry.lastName}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#ac6f07] bg-opacity-10 rounded-lg flex items-center justify-center">
                      <Mail className="w-5 h-5 text-[#ac6f07]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-semibold text-gray-900">{enquiry.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#ac6f07] bg-opacity-10 rounded-lg flex items-center justify-center">
                      <Phone className="w-5 h-5 text-[#ac6f07]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Phone</p>
                      <p className="font-semibold text-gray-900">{enquiry.phone}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-wider">
                  Quick Actions
                </h2>
                <div className="space-y-3">
                  <a
                    href={`mailto:${enquiry.email}`}
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-[#ac6f07] text-white rounded-xl font-semibold hover:bg-[#8d5a06] transition-all"
                  >
                    <Mail className="w-4 h-4" />
                    Send Email
                  </a>
                  <a
                    href={`tel:${enquiry.phone.replace(/\D/g, '')}`}
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    Call Client
                  </a>
                </div>
              </div>
            </div>

            {/* Event Details & Message */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-6 uppercase tracking-wider">
                  Event Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-[#ac6f07] mt-1" />
                    <div>
                      <p className="text-sm text-gray-600">Event Date</p>
                      <p className="font-semibold text-gray-900">
                        {new Date(enquiry.eventDate).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5" /> {/* Spacer */}
                    <div>
                      <p className="text-sm text-gray-600">Event Type</p>
                      <p className="font-semibold text-gray-900">{enquiry.eventType}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#ac6f07] mt-1" />
                    <div>
                      <p className="text-sm text-gray-600">Preferred Venue</p>
                      <p className="font-semibold text-gray-900">{enquiry.venue}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-[#ac6f07] mt-1" />
                    <div>
                      <p className="text-sm text-gray-600">Estimated Guests</p>
                      <p className="font-semibold text-gray-900">{enquiry.guestCount}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4 uppercase tracking-wider flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#ac6f07]" />
                  Client Message
                </h2>
                <div className="bg-gray-50 rounded-lg p-5">
                  <p className="text-gray-700 leading-relaxed">
                    {enquiry.message || 'No additional message provided.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default EnquiryViewPage;