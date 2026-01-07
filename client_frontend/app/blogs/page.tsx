"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, User, ArrowRight, Clock, Eye } from 'lucide-react';
import CommonBanner from '@/components/CommonBanner';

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
  updatedAt: string;
}

const BlogsPage: React.FC = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:4000';
      const res = await fetch(`${backendUrl}/api/blogs/active`);
      
      if (!res.ok) {
        throw new Error('Failed to fetch blogs');
      }
      
      const json = await res.json();
      setBlogs(json.data || []);
      setError('');
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Failed to load blogs');
      setBlogs([]);
    } finally {
      setLoading(false);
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

  if (error) {
    return (
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-12">
            <p className="text-red-600 text-lg">{error}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <CommonBanner
        title="Our Blog"
        subtitle="Expert advice, inspiration, and insights for planning your perfect event"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blogs" }
        ]}
        height="medium"
      />
      <section className="py-20 px-4 bg-gradient-to-br from-gray-50 via-white to-pink-50">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block px-4 py-2 bg-pink-100 rounded-full mb-4">
            <h2 className="text-pink-600 font-semibold text-xl tracking-wider">OUR BLOG</h2>
          </div>
         
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Expert advice, inspiration, and insights for planning your perfect event
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* No Blogs Message */}
        {blogs.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No blog posts available at the moment.</p>
          </div>
        )}

        {/* Blog Grid */}
        {blogs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {blogs.map((blog, index) => (
                <article
                  key={blog._id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                  style={{
                    animation: `slideUp 0.6s ease-out ${index * 0.1}s both`
                  }}
                >
                  {/* Image */}
                  <Link href={`/blogs/${blog.slug}`} className="block relative h-64 overflow-hidden">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-md">
                      <span className="text-pink-600 font-semibold text-xs uppercase tracking-wider">
                        {blog.category}
                      </span>
                    </div>
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </Link>

                  {/* Content */}
                  <div className="p-6">
                    {/* Meta Info */}
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(blog.publishDate || blog.createdAt)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        <span>{blog.views}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <Link href={`/blogs/${blog.slug}`}>
                      <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-pink-600 transition-colors duration-300 line-clamp-2">
                        {blog.title}
                      </h3>
                    </Link>

                    {/* Excerpt */}
                    <div 
                      className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3 prose prose-sm max-w-none"
                      dangerouslySetInnerHTML={{ __html: blog.excerpt }}
                    />

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{blog.author}</span>
                      </div>
                      <Link
                        href={`/blogs/${blog.slug}`}
                        className="flex items-center gap-1 text-pink-600 font-semibold text-sm group-hover:gap-2 transition-all duration-300"
                      >
                        Read More
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
      </div>

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }
      `}</style>
    </section>
    </>
  );
};

export default BlogsPage;