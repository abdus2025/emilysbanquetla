'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import AdminSidebar from '@/components/AdminSidebar';
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  MapPin,
  Users,
  Utensils,
  Layout,
  FileText,
  DollarSign,
  CheckCircle,
  XCircle,
  Edit,
  Trash2,
  Download,
} from 'lucide-react';

interface BookingDetails {
  _id?: string;
  id?: number;
  bookingNumber: string;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  eventDate: string;
  eventType: string;
  venue: string;
  guestCount: number;
  startTime: string;
  endTime: string;
  cateringPreference: string;
  setupPreference?: string;
  budgetRange?: string;
  specialRequirements: string;
  heardFrom?: string;
  amount?: string;
  deposit?: string;
  balance?: string;
  createdAt: string;
  updatedAt?: string;
}

const ViewBooking = () => {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const [booking, setBooking] = useState<BookingDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch reservation by id
  useEffect(() => {
    if (!id) return;

    const fetchBooking = async () => {
      try {
        setLoading(true);
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
        const res = await fetch(`${backendUrl}/api/reservations/${id}`);
        if (!res.ok) throw new Error('Failed to fetch reservation');
        const data = await res.json();

        // Map API response to BookingDetails
        setBooking({
          _id: data._id,
          bookingNumber: data._id?.slice(-6).toUpperCase() || 'N/A',
          status: data.status || 'pending',
          firstName: data.firstName || '',
          lastName: data.lastName || '',
          phone: data.phone || '',
          email: data.email || '',
          eventDate: data.eventDate ? new Date(data.eventDate).toISOString().split('T')[0] : '',
          eventType: data.eventType || '',
          venue: data.venue || '',
          guestCount: data.guestCount || 0,
          startTime: data.startTime || '',
          endTime: data.endTime || '',
          cateringPreference: data.cateringPreference || '',
          setupPreference: data.setupPreference || '',
          budgetRange: data.budgetRange || '',
          specialRequirements: data.specialRequirements || '',
          heardFrom: data.heardFrom || '',
          createdAt: data.createdAt ? new Date(data.createdAt).toLocaleString() : '',
          updatedAt: data.updatedAt ? new Date(data.updatedAt).toLocaleString() : '',
        });
        setError(null);
      } catch (err) {
        console.error('Error fetching booking:', err);
        setError('Failed to load booking details');
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [id]);

  // Moved these functions here (before return)
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'cancelled':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'completed':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
      case 'completed':
        return <CheckCircle className="w-5 h-5" />;
      case 'cancelled':
        return <XCircle className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  const handleEdit = () => {
    if (!booking?._id) return;
    router.push(`/admin/bookings/edit/${booking._id}`);
  };

  const handleDelete = async () => {
    if (!booking?._id) return;
    if (!confirm('Are you sure you want to delete this booking?')) return;

    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
      const res = await fetch(`${backendUrl}/api/reservations/${booking._id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Delete failed');
      alert('Booking deleted successfully');
      router.push('/admin/bookings');
    } catch (err) {
      console.error('Delete error:', err);
      alert('Failed to delete booking');
    }
  };

  const handleDownload = () => {
    alert('Downloading booking details as PDF...');
  };

  // Update booking status (confirm / cancel)
// Enhanced updateStatus function for ViewBooking component
// Replace the existing updateStatus function with this improved version

const updateStatus = async (newStatus: string) => {
  if (!booking?._id) {
    alert('Booking ID not found');
    return;
  }
  
  try {
    console.log('Updating status to:', newStatus);
    console.log('Booking ID:', booking._id);
    
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
    const url = `${backendUrl}/api/reservations/${booking._id}`;
    
    console.log('Request URL:', url);
    
    const res = await fetch(url, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ status: newStatus }),
    });
    
    console.log('Response status:', res.status);
    
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      console.error('Error response:', errorData);
      throw new Error(errorData?.message || `Failed to update status (Status: ${res.status})`);
    }
    
    const json = await res.json();
    console.log('Success response:', json);
    
    // Update local state so UI reflects change immediately
    setBooking((prev) =>
      prev
        ? {
            ...prev,
            status: newStatus as BookingDetails['status'],
            updatedAt: new Date().toLocaleString(),
          }
        : prev
    );
    
    alert(json?.message || 'Status updated successfully');
    try {
      localStorage.setItem('reservations-updated', String(Date.now()));
    } catch (e) {
      console.warn('Could not write reservations-updated to localStorage', e);
    }
  } catch (err) {
    console.error('Status update error:', err);
    alert(`Failed to update booking status: ${err instanceof Error ? err.message : 'Unknown error'}`);
  }
};

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <AdminSidebar />
        <div className="flex-1 lg:ml-64 flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-600">Loading booking details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <AdminSidebar />
        <div className="flex-1 lg:ml-64 p-6">
          <div className="max-w-6xl mx-auto">
            <div className="bg-red-50 border border-red-300 rounded-xl p-6 text-center">
              <p className="text-red-700 font-semibold">{error || 'Booking not found'}</p>
              <button
                onClick={() => router.push('/admin/bookings')}
                className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Back to Bookings
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />

      <div className="flex-1 lg:ml-64">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => router.push('/admin/bookings')}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-6 h-6 text-gray-600" />
                </button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Booking Details
                  </h1>
                  <p className="text-sm text-gray-600 mt-1">
                    {booking.bookingNumber}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-2 px-4 py-2 border-2 border-gray-300 rounded-xl font-semibold hover:bg-gray-50 transition-all"
                >
                  <Download className="w-5 h-5" />
                  Download
                </button>
                <button
                  onClick={handleEdit}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
                >
                  <Edit className="w-5 h-5" />
                  Edit
                </button>
                <button
                  onClick={handleDelete}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6">
          <div className="max-w-6xl mx-auto">
            {/* Status Card */}
            <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-6">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <span
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border-2 ${getStatusColor(
                      booking.status
                    )}`}
                  >
                    {getStatusIcon(booking.status)}
                    {booking.status.charAt(0).toUpperCase() +
                      booking.status.slice(1)}
                  </span>
                  <div>
                    <p className="text-sm text-gray-600">Booking Status</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Last updated: {booking.updatedAt || 'N/A'}
                    </p>
                  </div>
                </div>

                {booking.status === 'pending' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateStatus('confirmed')}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all"
                    >
                      Confirm Booking
                    </button>
                    <button
                      onClick={() => updateStatus('cancelled')}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-all"
                    >
                      Cancel Booking
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Information */}
              <div className="lg:col-span-2 space-y-6">
                {/* Personal Information */}
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-[#d4af76]">
                    <User className="w-6 h-6 text-[#d4af76]" />
                    <h2 className="text-xl font-bold text-gray-900">
                      Personal Information
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-2">
                        First Name
                      </label>
                      <p className="text-base text-gray-900 font-medium">
                        {booking.firstName}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-2">
                        Last Name
                      </label>
                      <p className="text-base text-gray-900 font-medium">
                        {booking.lastName}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-2">
                        <Phone className="w-4 h-4 inline mr-2" />
                        Phone Number
                      </label>
                      <p className="text-base text-gray-900 font-medium">
                        {booking.phone}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-2">
                        <Mail className="w-4 h-4 inline mr-2" />
                        Email Address
                      </label>
                      <p className="text-base text-blue-600 font-medium break-all">
                        {booking.email}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Event Details */}
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-[#d4af76]">
                    <Calendar className="w-6 h-6 text-[#d4af76]" />
                    <h2 className="text-xl font-bold text-gray-900">
                      Event Details
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-2">
                        Event Date
                      </label>
                      <p className="text-base text-gray-900 font-medium">
                        {new Date(booking.eventDate).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-2">
                        Event Type
                      </label>
                      <p className="text-base text-gray-900 font-medium">
                        {booking.eventType}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-2">
                        <MapPin className="w-4 h-4 inline mr-2" />
                        Venue
                      </label>
                      <p className="text-base text-gray-900 font-medium">
                        {booking.venue}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-2">
                        <Users className="w-4 h-4 inline mr-2" />
                        Number of Guests
                      </label>
                      <p className="text-base text-gray-900 font-medium">
                        {booking.guestCount} guests
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-2">
                        <Clock className="w-4 h-4 inline mr-2" />
                        Start Time
                      </label>
                      <p className="text-base text-gray-900 font-medium">
                        {booking.startTime} {/* Fixed: Use booking.startTime (was bookingData.startTime) */}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-2">
                        <Clock className="w-4 h-4 inline mr-2" />
                        End Time
                      </label>
                      <p className="text-base text-gray-900 font-medium">
                        {booking.endTime} {/* Fixed: Use booking.endTime (was booking.email) */}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Service Preferences */}
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-[#d4af76]">
                    <Utensils className="w-6 h-6 text-[#d4af76]" />
                    <h2 className="text-xl font-bold text-gray-900">
                      Service Preferences
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-2">
                        Catering Preference
                      </label>
                      <p className="text-base text-gray-900 font-medium">
                        {booking.cateringPreference}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-600 mb-2">
                        <Layout className="w-4 h-4 inline mr-2" />
                        Room Setup Style
                      </label>
                      <p className="text-base text-gray-900 font-medium">
                        {booking.setupPreference}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Special Requirements */}
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-[#d4af76]">
                    <FileText className="w-6 h-6 text-[#d4af76]" />
                    <h2 className="text-xl font-bold text-gray-900">
                      Special Requirements
                    </h2>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <p className="text-base text-gray-900 leading-relaxed whitespace-pre-wrap">
                      {booking.specialRequirements || 'No special requirements specified.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                {/* Payment Summary */}
                {/* (Empty for now—add content if needed) */}

                {/* Booking Information */}
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    Booking Information
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="text-gray-600 block mb-1">Booking Number</span>
                      <span className="text-gray-900 font-semibold">
                        {booking.bookingNumber}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600 block mb-1">Created On</span>
                      <span className="text-gray-900 font-semibold">
                        {booking.createdAt}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600 block mb-1">Last Updated</span>
                      <span className="text-gray-900 font-semibold">
                        {booking.updatedAt || 'N/A'}
                      </span>
                    </div>
                    {booking.heardFrom && (
                      <div>
                        <span className="text-gray-600 block mb-1">How They Found Us</span>
                        <span className="text-gray-900 font-semibold">
                          {booking.heardFrom}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    Quick Actions
                  </h3>
                  <div className="space-y-2">
                    <button className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-all text-left">
                      Send Confirmation Email
                    </button>
                    <button className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-all text-left">
                      Generate Invoice
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ViewBooking;