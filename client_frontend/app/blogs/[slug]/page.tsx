"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Calendar, User, Clock, Eye, ArrowRight, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';

interface Blog {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  status: string;
  image: string;
  publishDate?: string;
  views: number;
  createdAt: string;
  seoH1?: string;
  seoH2?: string;
  metaTitle?: string;
  metaDescription?: string;
}

const BlogDetailPage: React.FC = () => {
  const params = useParams();
  const slug = params?.slug as string;
  
  const [blog, setBlog] = useState<Blog | null>(null);
  const [recentBlogs, setRecentBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (slug) {
      fetchBlogBySlug(slug);
      fetchRecentBlogs();
    }
  }, [slug]);

  const fetchBlogBySlug = async (slug: string) => {
    try {
      setLoading(true);
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
      
      // Fetch all active blogs and find by slug
      const res = await fetch(`${backendUrl}/api/blogs/active`);
      
      if (!res.ok) {
        throw new Error('Failed to fetch blog');
      }
      
      const json = await res.json();
      const foundBlog = json.data.find((b: Blog) => b.slug === slug);
      
      if (!foundBlog) {
        setError('Blog post not found');
        setBlog(null);
      } else {
        setBlog(foundBlog);
        setError('');
      }
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Failed to load blog post');
      setBlog(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecentBlogs = async () => {
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
      const res = await fetch(`${backendUrl}/api/blogs/active`);
      
      if (!res.ok) return;
      
      const json = await res.json();
      // Get latest 5 blogs
      const recent = json.data.slice(0, 5);
      setRecentBlogs(recent);
    } catch (err) {
      console.error('Fetch recent blogs error:', err);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  if (loading) {
    return (
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
          </div>
        </div>
      </section>
    );
  }

  if (error || !blog) {
    return (
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-12">
            <p className="text-red-600 text-lg mb-6">{error || 'Blog post not found'}</p>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-pink-600 hover:text-pink-700 font-semibold"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
              Back to Blog
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-gray-50 via-white to-pink-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Featured Image */}
            <div className="rounded-2xl overflow-hidden shadow-xl mb-8">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-[400px] object-cover"
              />
            </div>

            {/* Article Header */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              {/* Category Badge */}
              <div className="inline-block px-4 py-2 bg-pink-100 rounded-full mb-4">
                <span className="text-pink-600 font-semibold text-sm tracking-wider uppercase">
                  {blog.category}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl md:text-2xl font-serif font-bold text-gray-800 mb-6">
                {blog.seoH1 || blog.title}
              </h1>

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-6 pb-6 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-pink-600" />
                  <span className="font-medium">{blog.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-pink-600" />
                  <span>{formatDate(blog.publishDate || blog.createdAt)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-pink-600" />
                  <span>{blog.views} views</span>
                </div>
              </div>

              {/* Excerpt */}
              <div 
                className="text-xl text-gray-700 leading-relaxed italic border-l-4 border-pink-500 pl-6 mb-6 prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{ __html: blog.excerpt }}
              />

              {/* Share Buttons */}
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-600 flex items-center gap-2">
                  <Share2 className="w-4 h-4" />
                  Share:
                </span>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
                  title="Share on Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${blog.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-sky-500 text-white rounded-full hover:bg-sky-600 transition-colors"
                  title="Share on Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-blue-700 text-white rounded-full hover:bg-blue-800 transition-colors"
                  title="Share on LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Article Content */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              {blog.seoH2 && (
                <h2 className="text-3xl font-serif font-bold text-gray-800 mb-6">
                  {blog.seoH2}
                </h2>
              )}
              <div 
                className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />
            </div>

            {/* Back to Blog Button */}
            <div className="mt-8">
              <Link
                href="/blogs"
                className="inline-flex items-center gap-2 text-pink-600 hover:text-pink-700 font-semibold text-lg"
              >
                <ArrowRight className="w-5 h-5 rotate-180" />
                Back to All Articles
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Recent Posts */}
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h3 className="text-2xl font-serif font-bold text-gray-800 mb-6 pb-4 border-b border-gray-200">
                Recent Articles
              </h3>
              <div className="space-y-6">
                {recentBlogs.map((recentBlog) => (
                  <Link
                    key={recentBlog._id}
                    href={`/blogs/${recentBlog.slug}`}
                    className="group block"
                  >
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden">
                        <img
                          src={recentBlog.image}
                          alt={recentBlog.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-gray-800 line-clamp-2 group-hover:text-pink-600 transition-colors mb-2">
                          {recentBlog.title}
                        </h4>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Calendar className="w-3 h-3" />
                          <span>{formatDate(recentBlog.publishDate || recentBlog.createdAt)}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* View All Link */}
              <Link
                href="/blogs"
                className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                View All Articles
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogDetailPage;