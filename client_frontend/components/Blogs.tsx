"use client";
import Image from 'next/image';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { Calendar, User, ArrowRight, Clock, Eye } from 'lucide-react';

interface BlogPost {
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

const BlogsSection: React.FC = () => {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const visiblePosts = 3; // Always show only 3 posts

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
      setBlogPosts(json.data || []);
      setError('');
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Failed to load blogs');
      setBlogPosts([]);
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

  const calculateReadTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    const readTime = Math.ceil(wordCount / wordsPerMinute);
    return `${readTime} min read`;
  };

  const displayedPosts = blogPosts.slice(0, visiblePosts);
  const hasMorePosts = visiblePosts < blogPosts.length;

  if (loading) {
    return (
      <section className="relative py-20 px-4 bg-gradient-to-br from-gray-50 via-white to-pink-50">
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
      <section className="relative py-20 px-4 bg-gradient-to-br from-gray-50 via-white to-pink-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-12">
            <p className="text-red-600 text-lg">{error}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-20 px-4 bg-gradient-to-br from-gray-50 via-white to-pink-50 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-20 left-10 opacity-10 animate-float pointer-events-none">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
          <rect x="20" y="20" width="60" height="60" rx="8" stroke="#EC4899" strokeWidth="2"/>
          <rect x="30" y="30" width="40" height="40" rx="4" stroke="#F472B6" strokeWidth="2"/>
        </svg>
      </div>

      <div className="absolute bottom-20 right-10 opacity-10 animate-float-delayed pointer-events-none">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <circle cx="60" cy="60" r="50" stroke="#A855F7" strokeWidth="2"/>
          <path d="M60 20 L70 50 L100 60 L70 70 L60 100 L50 70 L20 60 L50 50 Z" stroke="#C084FC" strokeWidth="2" fill="none"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block px-4 py-2 bg-pink-100 rounded-full mb-4">
            <span className="text-pink-600 font-semibold text-sm tracking-wider">OUR BLOG</span>
          </div>
         
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Expert advice, inspiration, and insights for planning your perfect event
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* No Blogs Message */}
        {blogPosts.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No blog posts available at the moment.</p>
          </div>
        )}

        {/* Blog Grid */}
        {blogPosts.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {displayedPosts.map((post, index) => (
                <article
                  key={post._id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
                  style={{
                    animation: `slideUp 0.6s ease-out ${index * 0.1}s both`
                  }}
                >
                  {/* Image */}
                  <Link href={`/blogs/${post.slug}`} className="block">
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        width={400}
                        height={256}
                        unoptimized
                      />
                      {/* Category Badge */}
                      <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-md">
                        <span className="text-pink-600 font-semibold text-xs uppercase tracking-wider">
                          {post.category}
                        </span>
                      </div>
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    </div>
                  </Link>

                  {/* Content */}
                  <div className="p-6">
                    {/* Meta Info */}
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3 flex-wrap">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(post.publishDate || post.createdAt)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{calculateReadTime(post.content)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        <span>{post.views}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <Link href={`/blogs/${post.slug}`}>
                      <h3 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-pink-600 transition-colors duration-300 line-clamp-2">
                        {post.title}
                      </h3>
                    </Link>

                    {/* Excerpt */}
                    <div 
                      className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3 prose prose-sm max-w-none"
                      dangerouslySetInnerHTML={{ __html: post.excerpt }}
                    />

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{post.author}</span>
                      </div>
                      <Link 
                        href={`/blogs/${post.slug}`}
                        className="flex items-center gap-1 text-pink-600 font-semibold text-sm group-hover:gap-2 transition-all duration-300 cursor-pointer"
                      >
                        Read More
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* View More Button */}
            {hasMorePosts && (
              <div className="text-center animate-fade-in">
                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-3 bg-rose-600 hover:bg-rose-700 cursor-pointer text-white px-12 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:from-pink-600 hover:to-purple-700 group"
                >
                  <span>View More Articles</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <p className="text-gray-500 text-sm mt-4">
                  Showing {visiblePosts} of {blogPosts.length} articles
                </p>
              </div>
            )}
          </>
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

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float 6s ease-in-out 2s infinite;
        }
      `}</style>
    </section>
  );
};

export default BlogsSection;