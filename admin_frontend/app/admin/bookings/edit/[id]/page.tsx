'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import AdminSidebar from '@/components/AdminSidebar';
import {
  ArrowLeft,
  Save,
  X,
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
} from 'lucide-react';

interface BookingFormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  eventDate: string;
  eventType: string;
  venue: string;
  guestCount: string;
  startTime: string;
  endTime: string;
  cateringPreference: string;
  setupPreference: string;
  budgetRange: string;
  specialRequirements: string;
  heardFrom: string;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  amount: string;
  deposit: string;
  balance: string;
}

const EditBooking = () => {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<BookingFormData>({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    eventDate: '',
    eventType: '',
    venue: '',
    guestCount: '',
    startTime: '',
    endTime: '',
    cateringPreference: '',
    setupPreference: '',
    budgetRange: '',
    specialRequirements: '',
    heardFrom: '',
    status: 'pending',
    amount: '',
    deposit: '',
    balance: '',
  });

  // Fetch booking data when component mounts
  useEffect(() => {
    if (!id) return;

    const fetchBooking = async () => {
      try {
        setLoading(true);
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
        const res = await fetch(`${backendUrl}/api/reservations/${id}`);
        if (!res.ok) throw new Error('Failed to fetch reservation');
        const data = await res.json();

        // Map API response to form data
        setFormData({
          firstName: data.firstName || '',
          lastName: data.lastName || '',
          phone: data.phone || '',
          email: data.email || '',
          eventDate: data.eventDate ? new Date(data.eventDate).toISOString().split('T')[0] : '',
          eventType: data.eventType || '',
          venue: data.venue || '',
          guestCount: data.guestCount?.toString() || '',
          startTime: data.startTime || '',
          endTime: data.endTime || '',
          cateringPreference: data.cateringPreference || '',
          setupPreference: data.setupPreference || '',
          budgetRange: data.budgetRange || '',
          specialRequirements: data.specialRequirements || '',
          heardFrom: data.heardFrom || '',
          status: data.status || 'pending',
          amount: data.amount || '',
          deposit: data.deposit || '',
          balance: data.balance || '',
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

  const eventTypes = [
    'Anniversary',
    'Auction',
    'Baby Shower',
    'Bar Mitzvah',
    'Bat Mitzvah',
    'Birthday',
    'Bridal Shower',
    'Corporate Event',
    'Christening',
    'Engagement',
    'Fashion Show',
    'Filming',
    'Fundraiser',
    'Graduation',
    'Holiday Party',
    'Luncheon',
    'Prom',
    'Quinceanera',
    'Wedding',
    'Other',
  ];

  const venues = ['Huntington Park CA', 'Eastern ave. La CA'];

  const cateringOptions = [
    'Full Catering Service',
    'Partial Catering',
    'External Caterer',
    'No Catering Needed',
  ];

  const setupOptions = [
    'Banquet Style',
    'Theater Style',
    'Classroom Style',
    'Cocktail Style',
    'U-Shape',
    'Boardroom',
    'Custom Setup',
  ];

  const statusOptions: Array<'confirmed' | 'pending' | 'cancelled' | 'completed'> = [
    'pending',
    'confirmed',
    'completed',
    'cancelled',
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setHasChanges(true);

    // Auto-calculate balance when amount or deposit changes
    if (name === 'amount' || name === 'deposit') {
      const amount = name === 'amount' ? parseFloat(value) || 0 : parseFloat(formData.amount) || 0;
      const deposit = name === 'deposit' ? parseFloat(value) || 0 : parseFloat(formData.deposit) || 0;
      const balance = Math.max(0, amount - deposit);
      setFormData((prev) => ({
        ...prev,
        [name]: value,
        balance: balance.toString(),
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
      
      // Prepare the data to send with explicit fields
      const updateData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        email: formData.email,
        eventDate: formData.eventDate,
        eventType: formData.eventType,
        venue: formData.venue,
        guestCount: parseInt(formData.guestCount) || 0,
        startTime: formData.startTime,
        endTime: formData.endTime,
        cateringPreference: formData.cateringPreference,
        setupPreference: formData.setupPreference,
        budgetRange: formData.budgetRange,
        specialRequirements: formData.specialRequirements,
        heardFrom: formData.heardFrom,
        status: formData.status, // Explicitly include status
        amount: formData.amount,
        deposit: formData.deposit,
        balance: formData.balance,
      };

      console.log('Updating booking with data:', updateData);
      
      const res = await fetch(`${backendUrl}/api/reservations/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(updateData),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData?.message || `Failed to update booking (Status: ${res.status})`);
      }
      
      const result = await res.json();
      console.log('Update successful:', result);
      
      setHasChanges(false);
      alert(result?.message || 'Booking updated successfully!');
      try {
        localStorage.setItem('reservations-updated', String(Date.now()));
      } catch (e) {
        console.warn('Could not write reservations-updated to localStorage', e);
      }
      router.push('/admin/bookings');
    } catch (err) {
      console.error('Error updating booking:', err);
      alert(`Failed to update booking: ${err instanceof Error ? err.message : 'Please try again.'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    if (hasChanges) {
      if (confirm('You have unsaved changes. Are you sure you want to leave?')) {
        router.push(`/admin/bookings/${id}`);
      }
    } else {
      router.push(`/admin/bookings/`);
    }
  };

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

  // Loading state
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

  // Error state
  if (error) {
    return (
      <div className="flex min-h-screen bg-gray-50">
        <AdminSidebar />
        <div className="flex-1 lg:ml-64 p-6">
          <div className="max-w-6xl mx-auto">
            <div className="bg-red-50 border border-red-300 rounded-xl p-6 text-center">
              <p className="text-red-700 font-semibold">{error}</p>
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
                  onClick={handleCancel}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ArrowLeft className="w-6 h-6 text-gray-600" />
                </button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Edit Booking</h1>
                  <p className="text-sm text-gray-600 mt-1">
                    {id?.slice(-6).toUpperCase() || 'Loading...'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 rounded-xl font-semibold hover:bg-gray-50 transition-all"
                >
                  <X className="w-5 h-5" />
                  Cancel
                </button>
                <button
                  type="submit"
                  form="edit-booking-form"
                  disabled={isSubmitting || !hasChanges}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#ac6f07] to-[#8d5a06] text-white rounded-xl font-bold hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save className="w-5 h-5" />
                  {isSubmitting ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6">
          <form id="edit-booking-form" onSubmit={handleSubmit} className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Form Section */}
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
                      <label
                        htmlFor="firstName"
                        className="block text-black text-sm font-medium mb-2 uppercase tracking-wider"
                      >
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#d4af76] focus:border-transparent transition-all"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lastName"
                        className="block text-black text-sm font-medium mb-2 uppercase tracking-wider"
                      >
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#d4af76] focus:border-transparent transition-all"
                        placeholder="Doe"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-black text-sm font-medium mb-2 uppercase tracking-wider"
                      >
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#d4af76] focus:border-transparent transition-all"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-black text-sm font-medium mb-2 uppercase tracking-wider"
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#d4af76] focus:border-transparent transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                </div>

                {/* Event Details */}
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-[#d4af76]">
                    <Calendar className="w-6 h-6 text-[#d4af76]" />
                    <h2 className="text-xl font-bold text-gray-900">Event Details</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="eventDate"
                        className="block text-black text-sm font-medium mb-2 uppercase tracking-wider"
                      >
                        Event Date *
                      </label>
                      <input
                        type="date"
                        id="eventDate"
                        name="eventDate"
                        required
                        value={formData.eventDate}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#d4af76] focus:border-transparent transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="eventType"
                        className="block text-black text-sm font-medium mb-2 uppercase tracking-wider"
                      >
                        Event Type *
                      </label>
                      <select
                        id="eventType"
                        name="eventType"
                        required
                        value={formData.eventType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#d4af76] focus:border-transparent transition-all"
                      >
                        <option value="">Select Event Type</option>
                        {eventTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="venue"
                        className="block text-black text-sm font-medium mb-2 uppercase tracking-wider"
                      >
                        Preferred Venue *
                      </label>
                      <select
                        id="venue"
                        name="venue"
                        required
                        value={formData.venue}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#d4af76] focus:border-transparent transition-all"
                      >
                        <option value="">Select Venue</option>
                        {venues.map((venue) => (
                          <option key={venue} value={venue}>
                            {venue}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="guestCount"
                        className="block text-black text-sm font-medium mb-2 uppercase tracking-wider"
                      >
                        Number of Guests *
                      </label>
                      <input
                        type="number"
                        id="guestCount"
                        name="guestCount"
                        required
                        min="1"
                        value={formData.guestCount}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#d4af76] focus:border-transparent transition-all"
                        placeholder="50"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="startTime"
                        className="block text-black text-sm font-medium mb-2 uppercase tracking-wider"
                      >
                        Start Time *
                      </label>
                      <input
                        type="time"
                        id="startTime"
                        name="startTime"
                        required
                        value={formData.startTime}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#d4af76] focus:border-transparent transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="endTime"
                        className="block text-black text-sm font-medium mb-2 uppercase tracking-wider"
                      >
                        End Time
                      </label>
                      <input
                        type="time"
                        id="endTime"
                        name="endTime"
                        value={formData.endTime}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#d4af76] focus:border-transparent transition-all"
                      />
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
                      <label
                        htmlFor="cateringPreference"
                        className="block text-black text-sm font-medium mb-2 uppercase tracking-wider"
                      >
                        Catering Preference *
                      </label>
                      <select
                        id="cateringPreference"
                        name="cateringPreference"
                        required
                        value={formData.cateringPreference}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#d4af76] focus:border-transparent transition-all"
                      >
                        <option value="">Select Option</option>
                        {cateringOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="setupPreference"
                        className="block text-black text-sm font-medium mb-2 uppercase tracking-wider"
                      >
                        Room Setup Style *
                      </label>
                      <select
                        id="setupPreference"
                        name="setupPreference"
                        required
                        value={formData.setupPreference}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#d4af76] focus:border-transparent transition-all"
                      >
                        <option value="">Select Setup Style</option>
                        {setupOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Special Requirements */}
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-[#d4af76]">
                    <FileText className="w-6 h-6 text-[#d4af76]" />
                    <h2 className="text-xl font-bold text-gray-900">
                      Additional Information
                    </h2>
                  </div>

                  <div>
                    <label
                      htmlFor="specialRequirements"
                      className="block text-black text-sm font-medium mb-2 uppercase tracking-wider"
                    >
                      Special Requirements or Requests
                    </label>
                    <textarea
                      id="specialRequirements"
                      name="specialRequirements"
                      rows={5}
                      value={formData.specialRequirements}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#d4af76] focus:border-transparent transition-all resize-none"
                      placeholder="Please let us know about any special decorations, dietary restrictions, accessibility needs, audio/visual requirements, or other special requests..."
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                {/* Status Management */}
                <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    Booking Status
                  </h3>
                  <div>
                    <label
                      htmlFor="status"
                      className="block text-black text-sm font-medium mb-2 uppercase tracking-wider"
                    >
                      Status *
                    </label>
                    <select
                      id="status"
                      name="status"
                      required
                      value={formData.status}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border-2 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-[#d4af76] focus:border-transparent transition-all ${getStatusColor(
                        formData.status
                      )}`}
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Warning Box */}
                {hasChanges && (
                  <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-4">
                    <p className="text-sm text-yellow-800 font-semibold">
                      You have unsaved changes
                    </p>
                    <p className="text-xs text-yellow-700 mt-1">
                      Make sure to save your changes before leaving this page.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

export default EditBooking;