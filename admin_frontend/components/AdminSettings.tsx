'use client';

import React, { useState, useEffect } from 'react';
import AdminSidebar from './AdminSidebar';
import Image from 'next/image';
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  Facebook,
  User,
  Instagram,
  Youtube,
  Clock,
  Upload,
  Save,
  X,
  CheckCircle,
  AlertCircle,
  Globe,
  Copyright,
  Loader,
} from 'lucide-react';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';

interface BusinessHours {
  day: string;
  isOpen: boolean;
  openTime: string;
  closeTime: string;
}

const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [isSaving, setIsSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [error, setError] = useState('');
  const [logoPreview, setLogoPreview] = useState('/images/logo.png');
  const [logoFile, setLogoFile] = useState<File | null>(null);

  // General Settings
  const [generalSettings, setGeneralSettings] = useState({
    businessName: '',
    tagline: '',
    email: '',
    phone: '',
    alternatePhone: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
  });

  // Social Media Settings
  const [socialSettings, setSocialSettings] = useState({
    facebook: '',
    instagram: '',
    youtube: '',
    yelp: '',
    twitter: '',
    linkedin: '',
  });

  // Business Hours - Will be populated from backend
  const [businessHours, setBusinessHours] = useState<BusinessHours[]>([]);

  // Footer Settings
  const [footerSettings, setFooterSettings] = useState({
    copyrightText: '',
    additionalText: '',
    showSocialLinks: true,
    showBusinessHours: true,
  });

  // Fetch settings from backend
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${BACKEND_URL}/api/settings`);
        if (response.ok) {
          const data = await response.json();
          const settings = data.data || {};
          
          // Update general settings
          if (settings.businessName) setGeneralSettings(prev => ({
            ...prev,
            businessName: settings.businessName || prev.businessName,
            tagline: settings.tagline || prev.tagline,
            email: settings.email || prev.email,
            phone: settings.phone || prev.phone,
            alternatePhone: settings.alternatePhone || prev.alternatePhone,
            address1: settings.address1 || prev.address1,
            address2: settings.address2 || prev.address2,
            city: settings.city || prev.city,
            state: settings.state || prev.state,
            zipCode: settings.zipCode || prev.zipCode,
            country: settings.country || prev.country,
          }));

          // Update social settings
          if (settings.facebook !== undefined) setSocialSettings(prev => ({
            ...prev,
            facebook: settings.facebook || '',
            instagram: settings.instagram || '',
            youtube: settings.youtube || '',
            yelp: settings.yelp || '',
            twitter: settings.twitter || '',
            linkedin: settings.linkedin || '',
          }));

          // Update business hours
          if (settings.businessHours && settings.businessHours.length > 0) {
            setBusinessHours(settings.businessHours);
          }

          // Update footer settings
          if (settings.copyrightText !== undefined) setFooterSettings(prev => ({
            ...prev,
            copyrightText: settings.copyrightText || prev.copyrightText,
            additionalText: settings.additionalText || prev.additionalText,
            showSocialLinks: settings.showSocialLinks !== undefined ? settings.showSocialLinks : prev.showSocialLinks,
            showBusinessHours: settings.showBusinessHours !== undefined ? settings.showBusinessHours : prev.showBusinessHours,
          }));

          // Update logo
          if (settings.logo) {
            const logoUrl = settings.logo.startsWith('http') 
              ? settings.logo 
              : `${BACKEND_URL}${settings.logo}`;
            setLogoPreview(logoUrl);
          }
        }
      } catch (error) {
        console.error('Failed to fetch settings:', error);
        setError('Failed to load settings');
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setError('');
    
    try {
      const formData = new FormData();
      
      // Prepare settings object
      const settingsData = {
        businessName: generalSettings.businessName,
        tagline: generalSettings.tagline,
        email: generalSettings.email,
        phone: generalSettings.phone,
        alternatePhone: generalSettings.alternatePhone,
        address1: generalSettings.address1,
        address2: generalSettings.address2,
        city: generalSettings.city,
        state: generalSettings.state,
        zipCode: generalSettings.zipCode,
        country: generalSettings.country,
        facebook: socialSettings.facebook,
        instagram: socialSettings.instagram,
        youtube: socialSettings.youtube,
        yelp: socialSettings.yelp,
        twitter: socialSettings.twitter,
        linkedin: socialSettings.linkedin,
        businessHours: businessHours,
        copyrightText: footerSettings.copyrightText,
        additionalText: footerSettings.additionalText,
        showSocialLinks: footerSettings.showSocialLinks,
        showBusinessHours: footerSettings.showBusinessHours,
      };

      // If a logo file was selected, send multipart/form-data so backend can handle upload
      let response;
      if (logoFile) {
        // Append individual fields so backend receives them on req.body
        formData.append('logo', logoFile);
        Object.entries(settingsData).forEach(([key, value]) => {
          if (value === undefined || value === null) return;
          if (typeof value === 'object') {
            formData.append(key, JSON.stringify(value));
          } else {
            formData.append(key, String(value));
          }
        });

        response = await fetch(`${BACKEND_URL}/api/settings`, {
          method: 'PUT',
          body: formData,
        });
      } else {
        // No file upload — send JSON
        response = await fetch(`${BACKEND_URL}/api/settings`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(settingsData),
        });
      }

      if (response.ok) {
        const resJson = await response.json();
        // Update preview/logo state if backend returned saved settings
        if (resJson?.data?.logo) {
          setLogoPreview(resJson.data.logo.startsWith('http') ? resJson.data.logo : `${BACKEND_URL}${resJson.data.logo}`);
        }
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
        setLogoFile(null); // Reset logo file after save
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to save settings');
      }
    } catch (error) {
      console.error('Save error:', error);
      setError('Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  const updateBusinessHour = (index: number, field: keyof BusinessHours, value: any) => {
    const updated = [...businessHours];
    updated[index] = { ...updated[index], [field]: value };
    setBusinessHours(updated);
  };

  // Account update state
  const [accountEmail, setAccountEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [accountLoading, setAccountLoading] = useState(false);
  const [accountMessage, setAccountMessage] = useState('');
  const [accountError, setAccountError] = useState('');

  // Initialize account email from stored admin user if available
  useEffect(() => {
    try {
      const stored = localStorage.getItem('adminUser');
      if (stored) {
        const admin = JSON.parse(stored);
        if (admin?.email) setAccountEmail(admin.email);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  const handleAccountSave = async () => {
    setAccountLoading(true);
    setAccountError('');
    setAccountMessage('');
    try {
      const token = localStorage.getItem('adminToken');
      if (!token) {
        setAccountError('Not authenticated. Please login again.');
        setAccountLoading(false);
        return;
      }

      const body: any = {};
      if (newPassword) body.newPassword = newPassword;
      if (currentPassword) body.currentPassword = currentPassword;
      if (accountEmail) body.newEmail = accountEmail;

      const res = await fetch(`${BACKEND_URL}/api/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (res.ok) {
        setAccountMessage(data.message || 'Profile updated');
        // Update stored adminUser email if returned
        if (data?.data) {
          localStorage.setItem('adminUser', JSON.stringify(data.data));
        }
        setCurrentPassword('');
        setNewPassword('');
      } else {
        setAccountError(data.message || 'Failed to update profile');
      }
    } catch (err) {
      console.error('Account update error:', err);
      setAccountError('Server error. Please try again.');
    } finally {
      setAccountLoading(false);
    }
  };

  const tabs = [
    { id: 'general', name: 'General Info', icon: <Building2 className="w-5 h-5" /> },
    { id: 'contact', name: 'Contact Details', icon: <Phone className="w-5 h-5" /> },
    { id: 'social', name: 'Social Media', icon: <Globe className="w-5 h-5" /> },
    { id: 'account', name: 'Admin Account', icon: <User className="w-5 h-5" /> },
    { id: 'hours', name: 'Business Hours', icon: <Clock className="w-5 h-5" /> },
    { id: 'footer', name: 'Footer & Copyright', icon: <Copyright className="w-5 h-5" /> },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />

      {/* Main Content */}
      <div className="flex-1 lg:ml-64">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
                <p className="text-sm text-gray-600 mt-1">
                  Manage your website configuration and business information
                </p>
              </div>
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#ac6f07] to-[#8d5a06] text-white cursor-pointer rounded-xl font-bold hover:shadow-lg transition-all duration-300 disabled:opacity-50"
              >
                {isSaving ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Success Message */}
        {saveSuccess && (
          <div className="mx-6 mt-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <p className="text-green-800 font-semibold">Settings saved successfully!</p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mx-6 mt-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <p className="text-red-800 font-semibold">{error}</p>
            <button
              onClick={() => setError('')}
              className="ml-auto p-1 hover:bg-red-100 rounded"
            >
              <X className="w-4 h-4 text-red-600" />
            </button>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
            <div className="text-center">
              <Loader className="w-12 h-12 text-[#ac6f07] animate-spin mx-auto mb-4" />
              <p className="text-gray-600">Loading settings...</p>
            </div>
          </div>
        )}

        {/* Content */}
        {!loading && (
          <main className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar Tabs */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-4 sticky top-24">
                <nav className="space-y-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-r from-[#ac6f07] to-[#8d5a06] text-white shadow-lg'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {tab.icon}
                      <span className="font-semibold text-sm">{tab.name}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Content Area */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-xl shadow-md border border-gray-100">
                {/* General Info Tab */}
                {activeTab === 'general' && (
                  <div className="p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">General Information</h2>

                    {/* Logo Upload */}
                    <div className="mb-8">
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Business Logo
                      </label>
                      <div className="flex items-center gap-6">
                        <div className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center bg-white p-4">
                          <Image 
                            src={logoPreview}
                            alt="Logo Preview"
                            width={120}
                            height={100}
                            className="object-contain"
                            unoptimized={logoPreview.includes('localhost')}
                          />
                        </div>
                        <div>
                          <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                            <Upload className="w-4 h-4" />
                            <span className="text-sm font-semibold text-black">Upload New Logo</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleLogoUpload}
                              className="hidden"
                            />
                          </label>
                          <p className="text-xs text-black mt-2">
                            PNG, JPG or SVG. Max 2MB. Recommended: 512x512px
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Business Name */}
                    <div className="mb-6">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Business Name
                      </label>
                      <input
                        type="text"
                        value={generalSettings.businessName}
                        onChange={(e) =>
                          setGeneralSettings({ ...generalSettings, businessName: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                      />
                    </div>

                    {/* Tagline */}
                    <div className="mb-6">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Tagline
                      </label>
                      <input
                        type="text"
                        value={generalSettings.tagline}
                        onChange={(e) =>
                          setGeneralSettings({ ...generalSettings, tagline: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                      />
                    </div>
                  </div>
                )}

                {/* Contact Details Tab */}
                {activeTab === 'contact' && (
                  <div className="p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Contact Information</h2>

                    <div className="space-y-6">
                      {/* Email */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <Mail className="w-4 h-4 inline mr-2" />
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={generalSettings.email}
                          onChange={(e) =>
                            setGeneralSettings({ ...generalSettings, email: e.target.value })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                        />
                      </div>

                      {/* Primary Phone */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <Phone className="w-4 h-4 inline mr-2" />
                          Primary Phone
                        </label>
                        <input
                          type="tel"
                          value={generalSettings.phone}
                          onChange={(e) =>
                            setGeneralSettings({ ...generalSettings, phone: e.target.value })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                        />
                      </div>

                      {/* Alternate Phone */}
                      {/* <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <Phone className="w-4 h-4 inline mr-2" />
                          Alternate Phone (Optional)
                        </label>
                        <input
                          type="tel"
                          value={generalSettings.alternatePhone}
                          onChange={(e) =>
                            setGeneralSettings({ ...generalSettings, alternatePhone: e.target.value })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                        />
                      </div> */}

                      {/* Address Line 1 */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <MapPin className="w-4 h-4 inline mr-2" />
                          Address Line 1
                        </label>
                        <input
                          type="text"
                          value={generalSettings.address1}
                          onChange={(e) =>
                            setGeneralSettings({ ...generalSettings, address1: e.target.value })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                        />
                      </div>

                      {/* Address Line 2 */}
                      {/* <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Address Line 2 (Optional)
                        </label>
                        <input
                          type="text"
                          value={generalSettings.address2}
                          onChange={(e) =>
                            setGeneralSettings({ ...generalSettings, address2: e.target.value })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                        />
                      </div> */}

                      {/* City, State, Zip */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            City
                          </label>
                          <input
                            type="text"
                            value={generalSettings.city}
                            onChange={(e) =>
                              setGeneralSettings({ ...generalSettings, city: e.target.value })
                            }
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            State
                          </label>
                          <input
                            type="text"
                            value={generalSettings.state}
                            onChange={(e) =>
                              setGeneralSettings({ ...generalSettings, state: e.target.value })
                            }
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Zip Code
                          </label>
                          <input
                            type="text"
                            value={generalSettings.zipCode}
                            onChange={(e) =>
                              setGeneralSettings({ ...generalSettings, zipCode: e.target.value })
                            }
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                          />
                        </div>
                      </div>

                      {/* Country */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Country
                        </label>
                        <input
                          type="text"
                          value={generalSettings.country}
                          onChange={(e) =>
                            setGeneralSettings({ ...generalSettings, country: e.target.value })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Account Tab */}
                {activeTab === 'account' && (
                  <div className="p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Admin Account</h2>

                    {accountMessage && (
                      <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded">{accountMessage}</div>
                    )}
                    {accountError && (
                      <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded">{accountError}</div>
                    )}

                    <div className="mb-4">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Admin Email</label>
                      <input
                        type="email"
                        value={accountEmail}
                        onChange={(e) => setAccountEmail(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                      />
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Current Password</label>
                      <input
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                        placeholder="Enter current password to change password"
                      />
                    </div>

                    <div className="mb-6">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">New Password</label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                        placeholder="Leave blank if you don't want to change password"
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={handleAccountSave}
                        disabled={accountLoading}
                        className="px-6 py-3 bg-gradient-to-r from-[#ac6f07] to-[#8d5a06] text-white rounded-xl font-semibold disabled:opacity-50"
                      >
                        {accountLoading ? 'Saving...' : 'Update Account'}
                      </button>
                    </div>
                  </div>
                )}

                {/* Social Media Tab */}
                {activeTab === 'social' && (
                  <div className="p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Social Media Links</h2>

                    <div className="space-y-6">
                      {/* Facebook */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <Facebook className="w-4 h-4 inline mr-2 text-blue-600" />
                          Facebook
                        </label>
                        <input
                          type="url"
                          value={socialSettings.facebook}
                          onChange={(e) =>
                            setSocialSettings({ ...socialSettings, facebook: e.target.value })
                          }
                          placeholder="https://facebook.com/yourpage"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                        />
                      </div>

                      {/* Instagram */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <Instagram className="w-4 h-4 inline mr-2 text-pink-600" />
                          Instagram
                        </label>
                        <input
                          type="url"
                          value={socialSettings.instagram}
                          onChange={(e) =>
                            setSocialSettings({ ...socialSettings, instagram: e.target.value })
                          }
                          placeholder="https://instagram.com/yourpage"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                        />
                      </div>

                      {/* YouTube */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <Youtube className="w-4 h-4 inline mr-2 text-red-600" />
                          YouTube
                        </label>
                        <input
                          type="url"
                          value={socialSettings.youtube}
                          onChange={(e) =>
                            setSocialSettings({ ...socialSettings, youtube: e.target.value })
                          }
                          placeholder="https://youtube.com/@yourchannel"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                        />
                      </div>

                      {/* Yelp */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <Globe className="w-4 h-4 inline mr-2 text-red-500" />
                          Yelp
                        </label>
                        <input
                          type="url"
                          value={socialSettings.yelp}
                          onChange={(e) =>
                            setSocialSettings({ ...socialSettings, yelp: e.target.value })
                          }
                          placeholder="https://yelp.com/biz/yourbusiness"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                        />
                      </div>

                      {/* Twitter */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <Globe className="w-4 h-4 inline mr-2 text-blue-400" />
                          Twitter / X
                        </label>
                        <input
                          type="url"
                          value={socialSettings.twitter}
                          onChange={(e) =>
                            setSocialSettings({ ...socialSettings, twitter: e.target.value })
                          }
                          placeholder="https://twitter.com/yourhandle"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                        />
                      </div>

                      {/* LinkedIn */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <Globe className="w-4 h-4 inline mr-2 text-blue-700" />
                          LinkedIn
                        </label>
                        <input
                          type="url"
                          value={socialSettings.linkedin}
                          onChange={(e) =>
                            setSocialSettings({ ...socialSettings, linkedin: e.target.value })
                          }
                          placeholder="https://linkedin.com/company/yourcompany"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Business Hours Tab */}
                {activeTab === 'hours' && (
                  <div className="p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Business Hours</h2>
                    
                    <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                      <p className="text-sm text-blue-800">
                        <strong>Note:</strong> Friday & Saturday close at 1:00 AM (next day). Use 01:00 for the close time.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {businessHours.length > 0 ? (
                        businessHours.map((day, index) => (
                          <div
                            key={day.day}
                            className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl"
                          >
                            <div className="w-32">
                              <label className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked={day.isOpen}
                                  onChange={(e) =>
                                    updateBusinessHour(index, 'isOpen', e.target.checked)
                                  }
                                  className="w-4 h-4 text-[#ac6f07] border-gray-300 rounded focus:ring-[#ac6f07] text-black"
                                />
                                <span className="font-semibold text-black">{day.day}</span>
                              </label>
                            </div>

                            {day.isOpen ? (
                              <>
                                <div className="flex items-center gap-2 flex-1">
                                  <input
                                    type="time"
                                    value={day.openTime}
                                    onChange={(e) =>
                                      updateBusinessHour(index, 'openTime', e.target.value)
                                    }
                                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                                  />
                                  <span className="text-gray-500">to</span>
                                  <input
                                    type="time"
                                    value={day.closeTime}
                                    onChange={(e) =>
                                      updateBusinessHour(index, 'closeTime', e.target.value)
                                    }
                                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                                  />
                                </div>
                              </>
                            ) : (
                              <div className="flex-1">
                                <span className="text-red-600 font-semibold">Closed</span>
                              </div>
                            )}
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-8 text-gray-500">
                          <Clock className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                          <p>No business hours configured. They will be created when you save settings.</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Footer & Copyright Tab */}
                {activeTab === 'footer' && (
                  <div className="p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">
                      Footer & Copyright Settings
                    </h2>

                    <div className="space-y-6">
                      {/* Copyright Text */}
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Copyright Text
                        </label>
                        <input
                          type="text"
                          value={footerSettings.copyrightText}
                          onChange={(e) =>
                            setFooterSettings({ ...footerSettings, copyrightText: e.target.value })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                        />
                      </div>

                      {/* Additional Text */}
                      {/* <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Additional Footer Text (Optional)
                        </label>
                        <textarea
                          value={footerSettings.additionalText}
                          onChange={(e) =>
                            setFooterSettings({ ...footerSettings, additionalText: e.target.value })
                          }
                          rows={3}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                        />
                      </div> */}

                      {/* Show Social Links */}
                      {/* <div>
                        <label className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={footerSettings.showSocialLinks}
                            onChange={(e) =>
                              setFooterSettings({
                                ...footerSettings,
                                showSocialLinks: e.target.checked,
                              })
                            }
                            className="w-4 h-4 text-[#ac6f07] border-gray-300 rounded focus:ring-[#ac6f07]"
                          />
                          <span className="text-sm font-semibold text-gray-700">
                            Show social media links in footer
                          </span>
                        </label>
                      </div> */}

                      {/* Show Business Hours */}
                      {/* <div>
                        <label className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={footerSettings.showBusinessHours}
                            onChange={(e) =>
                              setFooterSettings({
                                ...footerSettings,
                                showBusinessHours: e.target.checked,
                              })
                            }
                            className="w-4 h-4 text-[#ac6f07] border-gray-300 rounded focus:ring-[#ac6f07]"
                          />
                          <span className="text-sm font-semibold text-gray-700">
                            Show business hours in footer
                          </span>
                        </label>
                      </div> */}

                      {/* Preview */}
                      <div className="mt-8 p-6 bg-gray-900 rounded-xl">
                        <p className="text-white text-center text-sm mb-2">
                          {footerSettings.copyrightText}
                        </p>
                        {footerSettings.additionalText && (
                          <p className="text-white/70 text-center text-xs">
                            {footerSettings.additionalText}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
        )}
      </div>
    </div>
  );
};

export default AdminSettings;