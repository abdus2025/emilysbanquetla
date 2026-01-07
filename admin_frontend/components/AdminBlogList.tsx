'use client';

import React, { useState, useEffect } from 'react';
import AdminSidebar from './AdminSidebar';
import Image from 'next/image';
import Link from 'next/link';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Calendar,
  User,
  Tag,
  CheckCircle,
  Clock,
  FileText,
} from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  status: 'published' | 'draft' | 'scheduled';
  image: string;
  publishDate: string;
  createdAt: string;
  views: number;
}

const AdminBlogList = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedPosts, setSelectedPosts] = useState<string[]>([]);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Fetch blog posts on mount
  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/blogs');
      if (!response.ok) {
        throw new Error('Failed to fetch blog posts');
      }
      const data = await response.json();
      const items = (data.data || []).map((p: any) => ({ ...p, id: p._id || p.id }));
      setPosts(items);
      setError('');
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Failed to load blog posts');
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || post.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published':
        return 'bg-green-100 text-green-700';
      case 'draft':
        return 'bg-yellow-100 text-yellow-700';
      case 'scheduled':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'published':
        return <CheckCircle className="w-4 h-4" />;
      case 'draft':
        return <Clock className="w-4 h-4" />;
      case 'scheduled':
        return <Calendar className="w-4 h-4" />;
      default:
        return null;
    }
  };

  // Strip HTML tags from excerpt/content
  const stripHtml = (html: string) => {
    if (!html) return '';
    // Remove HTML tags and decode HTML entities
    return html
      .replace(/<[^>]*>/g, '') // Remove HTML tags
      .replace(/&nbsp;/g, ' ') // Replace &nbsp; with space
      .replace(/&amp;/g, '&') // Replace &amp; with &
      .replace(/&lt;/g, '<') // Replace &lt; with <
      .replace(/&gt;/g, '>') // Replace &gt; with >
      .replace(/&quot;/g, '"') // Replace &quot; with "
      .replace(/&#39;/g, "'") // Replace &#39; with '
      .trim();
  };

  const toggleSelectPost = (id: string) => {
    setSelectedPosts((prev) =>
      prev.includes(id) ? prev.filter((postId) => postId !== id) : [...prev, id]
    );
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this blog post?')) {
      try {
        const response = await fetch(`/api/blogs?id=${id}`, {
          method: 'DELETE',
        });

        if (!response.ok) {
          throw new Error('Failed to delete blog post');
        }

        setPosts((prev) => prev.filter((post) => post.id !== id));
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } catch (err) {
        alert('Error deleting blog post');
        console.error('Delete error:', err);
      }
    }
  };

  const handleBulkDelete = async () => {
    if (confirm(`Are you sure you want to delete ${selectedPosts.length} blog posts?`)) {
      try {
        await Promise.all(
          selectedPosts.map((id) => fetch(`/api/blogs?id=${id}`, { method: 'DELETE' }))
        );

        setPosts((prev) => prev.filter((post) => !selectedPosts.includes(post.id)));
        setSelectedPosts([]);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } catch (err) {
        alert('Error deleting blog posts');
        console.error('Bulk delete error:', err);
      }
    }
  };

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
                <h1 className="text-2xl font-bold text-gray-900">Blog Management</h1>
                <p className="text-sm text-gray-600 mt-1">
                  Create, edit, and manage your blog posts
                </p>
              </div>
              <Link
                href="/admin/blog/add"
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#ac6f07] to-[#8d5a06] text-white rounded-xl font-bold hover:shadow-lg transition-all duration-300"
              >
                <Plus className="w-5 h-5" />
                New Post
              </Link>
            </div>
          </div>
        </header>

        {/* Success Message */}
        {saveSuccess && (
          <div className="mx-6 mt-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <p className="text-green-800 font-semibold">Operation completed successfully!</p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mx-6 mt-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
            <p className="text-red-800 font-semibold">{error}</p>
          </div>
        )}

        {/* Loading or Content */}
        {loading ? (
          <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-[#ac6f07] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">Loading blog posts...</p>
            </div>
          </div>
        ) : (
          <>
            {/* Main Content */}
            <main className="p-6">
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#ac6f07]/10 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-[#ac6f07]" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{posts.length}</p>
                      <p className="text-sm text-gray-600">Total Posts</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        {posts.filter((p) => p.status === 'published').length}
                      </p>
                      <p className="text-sm text-gray-600">Published</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        {posts.filter((p) => p.status === 'draft').length}
                      </p>
                      <p className="text-sm text-gray-600">Drafts</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Eye className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        {posts.reduce((sum, post) => sum + post.views, 0).toLocaleString()}
                      </p>
                      <p className="text-sm text-gray-600">Total Views</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Filters */}
              <div className="bg-white rounded-xl shadow-md border border-gray-100 mb-6">
                <div className="p-6">
                  <div className="flex flex-wrap gap-4 items-center justify-between">
                    {/* Search */}
                    <div className="flex-1 min-w-[300px]">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search posts..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                        />
                      </div>
                    </div>

                    {/* Status Filter */}
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent"
                    >
                      <option value="all">All Status</option>
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                      <option value="scheduled">Scheduled</option>
                    </select>

                    {/* Bulk Delete */}
                    {selectedPosts.length > 0 && (
                      <button
                        onClick={handleBulkDelete}
                        className="px-4 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 flex items-center gap-2 font-semibold"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete ({selectedPosts.length})
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Posts List */}
              <div className="space-y-4">
                {filteredPosts.map((post) => (
                  <div
                    key={post.id}
                    className={`bg-white rounded-xl shadow-md border-2 transition-all duration-300 ${
                      selectedPosts.includes(post.id)
                        ? 'border-[#ac6f07]'
                        : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className="p-6">
                      <div className="flex items-start gap-6">
                        {/* Checkbox */}
                        <input
                          type="checkbox"
                          checked={selectedPosts.includes(post.id)}
                          onChange={() => toggleSelectPost(post.id)}
                          className="mt-1 w-5 h-5 text-[#ac6f07] border-gray-300 rounded focus:ring-[#ac6f07]"
                        />

                        {/* Featured Image */}
                        <div className="relative w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden">
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover"
                          />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
                                {post.title}
                              </h3>
                              <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                                {stripHtml(post.excerpt || '')}
                              </p>
                            </div>
                            <span
                              className={`ml-4 inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(
                                post.status
                              )}`}
                            >
                              {getStatusIcon(post.status)}
                              {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
                            <div className="flex items-center gap-1">
                              <Tag className="w-4 h-4" />
                              {post.category}
                            </div>
                            <div className="flex items-center gap-1">
                              <User className="w-4 h-4" />
                              {post.author}
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {post.publishDate}
                            </div>
                        
                          </div>

                          <div className="flex items-center gap-2">
                           
                            <Link
                              href={`/admin/blog/edit/${post.id}`}
                              className="px-4 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 flex items-center gap-2 text-sm font-semibold"
                            >
                              <Edit className="w-4 h-4" />
                              Edit
                            </Link>
                            <button
                              onClick={() => handleDelete(post.id)}
                              className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 flex items-center gap-2 text-sm font-semibold"
                            >
                              <Trash2 className="w-4 h-4" />
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* No Results */}
              {filteredPosts.length === 0 && !loading && (
                <div className="bg-white rounded-xl shadow-md border border-gray-100 p-20 text-center">
                  <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600 text-xl font-semibold">No posts found</p>
                  <p className="text-gray-400 mt-2">Try adjusting your search or filters</p>
                </div>
              )}
            </main>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminBlogList;