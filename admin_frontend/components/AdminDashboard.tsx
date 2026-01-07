'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from './AdminSidebar';
import Link from 'next/link';
import {
  Calendar,
  Users,
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  ArrowUp,
  ArrowDown,
  MoreVertical,
} from 'lucide-react';

interface StatCard {
  title: string;
  value: string;
  change: string;
  changeType: 'up' | 'down';
  icon: React.ReactNode;
  color: string;
}

interface RecentEvent {
  id: number;
  title: string;
  client: string;
  date: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

const AdminDashboard = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [reservations, setReservations] = useState<any[]>([]);
  const [statsData, setStatsData] = useState({
    totalBookings: 0,
    confirmed: 0,
    pending: 0,
    completed: 0,
    cancelled: 0,
    totalClients: 0,
  });

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
      return;
    }

    const fetchReservations = async () => {
      try {
        setIsLoading(true);
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
        const res = await fetch(`${backendUrl}/api/reservations`);
        if (!res.ok) throw new Error('Failed to fetch reservations');
        const data = await res.json();
        setReservations(data || []);

        const total = (data && data.length) || 0;
        const confirmed = data.filter((r: any) => r.status === 'confirmed').length;
        const pending = data.filter((r: any) => r.status === 'pending').length;
        const completed = data.filter((r: any) => r.status === 'completed').length;
        const cancelled = data.filter((r: any) => r.status === 'cancelled').length;
        const clients = new Set((data || []).map((r: any) => r.email)).size;

        setStatsData({
          totalBookings: total,
          confirmed,
          pending,
          completed,
          cancelled,
          totalClients: clients,
        });

        setIsLoading(false);
      } catch (err) {
        console.error('Error fetching reservations for dashboard:', err);
        setIsLoading(false);
      }
    };

    fetchReservations();

    const storageHandler = (e: StorageEvent) => {
      if (e && e.key === 'reservations-updated') {
        fetchReservations();
      }
    };

    try {
      window.addEventListener('storage', storageHandler);
    } catch (e) {
      console.warn('Unable to attach storage event listener', e);
    }

    return () => {
      try {
        window.removeEventListener('storage', storageHandler);
      } catch (e) {
        // ignore
      }
    };
  }, [router]);

  const stats: StatCard[] = [
    {
      title: 'Total Bookings',
      value: String(statsData.totalBookings),
      change: '+0%',
      changeType: 'up',
      icon: <Calendar className="w-6 h-6" />,
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Total Clients',
      value: String(statsData.totalClients),
      change: '+0%',
      changeType: 'up',
      icon: <Users className="w-6 h-6" />,
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Pending Bookings',
      value: String(statsData.pending),
      change: '+0%',
      changeType: 'up',
      icon: <Clock className="w-6 h-6" />,
      color: 'from-yellow-500 to-yellow-600',
    },
  ];

  const recentEvents: RecentEvent[] = (reservations || [])
    .slice()
    .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5)
    .map((r: any, idx: number) => ({
      id: idx + 1,
      title: r.eventType || 'Event',
      client: `${r.firstName || ''} ${r.lastName || ''}`.trim() || r.email || 'Client',
      date: r.eventDate ? new Date(r.eventDate).toLocaleDateString() : (r.createdAt ? new Date(r.createdAt).toLocaleDateString() : ''),
      status: (r.status as any) || 'pending',
    }));

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-[#ac6f07] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />

      {/* Main Content */}
      <div className="flex-1 lg:ml-64">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-sm text-gray-600 mt-1">
                  Welcome back! Here's what's happening today.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">
                    {new Date().toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date().toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-lg`}
                  >
                    {stat.icon}
                  </div>
                  <div
                    className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                      stat.changeType === 'up'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {stat.changeType === 'up' ? (
                      <ArrowUp className="w-3 h-3" />
                    ) : (
                      <ArrowDown className="w-3 h-3" />
                    )}
                    {stat.change}
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                <p className="text-sm text-gray-600">{stat.title}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Events */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-100">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Recent Bookings</h2>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={async () => {
                        setIsLoading(true);
                        try {
                          const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
                          const res = await fetch(`${backendUrl}/api/reservations`);
                          if (res.ok) {
                            const data = await res.json();
                            setReservations(data || []);
                          }
                        } catch (err) {
                          console.error('Refresh reservations error:', err);
                        } finally {
                          setIsLoading(false);
                        }
                      }}
                      className="text-sm font-semibold text-[#ac6f07] hover:text-[#8d5a06] cursor-pointer"
                    >
                      Refresh
                    </button>
                    <Link href="/admin/bookings">
                    <button className="text-sm font-semibold text-[#ac6f07] hover:text-[#8d5a06] cursor-pointer">
                      View All
                    </button>
                    </Link>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentEvents.map((event) => (
                    <div
                      key={event.id}
                      className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100"
                    >
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 mb-1">{event.title}</h3>
                        <p className="text-sm text-gray-600">{event.client}</p>
                        <p className="text-xs text-gray-500 mt-1">{event.date}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(
                            event.status
                          )}`}
                        >
                          {getStatusIcon(event.status)}
                          {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                        </div>
                        
                        <button className="p-2 hover:bg-gray-100 rounded-lg">
                          <MoreVertical className="w-4 h-4 text-gray-400" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

           
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;