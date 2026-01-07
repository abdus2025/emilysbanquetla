"use client";

import React, { useState, useEffect } from "react";
import AdminSidebar from "./AdminSidebar";
import { useRouter } from "next/navigation";
import Image from "next/image";
import TiptapEditor from "./TiptapEditor";
import { Save, X, Upload, ArrowLeft, CheckCircle } from "lucide-react";

interface BlogFormProps {
  mode: "add" | "edit";
  postId?: string | number;
}

const AdminBlogForm: React.FC<BlogFormProps> = ({ mode, postId }) => {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    category: "Event Planning",
    author: "Emily's Team",
    status: "draft" as "published" | "draft" | "scheduled",
    image: "/images/fallback-banner.jpg",
    publishDate: "",
    // SEO Fields
    seoH1: "",
    seoH2: "",
    metaTitle: "",
    metaKeywords: "",
    metaDescription: "",
  });

  const categories = [
    "Event Planning",
    "Holiday Events",
    "Wedding Trends",
    "Corporate Events",
    "Baby Shower",
    "Graduations",
  ];

  // Load post data if editing
  useEffect(() => {
    const fetchPost = async (id: string | number) => {
      try {
        const res = await fetch(`/api/blogs?id=${id}`);
        if (!res.ok) throw new Error('Failed to fetch post');
        const json = await res.json();
        const post = json.data || json;

        console.log('Fetched post for edit:', post);

        const get = (obj: any, ...keys: string[]) => {
          for (const k of keys) {
            if (obj && Object.prototype.hasOwnProperty.call(obj, k) && obj[k] != null) return obj[k];
          }
          return undefined;
        };

        const mapped = {
          title: get(post, 'title', 'Title') || '',
          slug: get(post, 'slug', 'url', 'permalink') || '',
          excerpt: get(post, 'excerpt', 'summary', 'description', 'content') || '',
          category: get(post, 'category', 'cat') || 'Event Planning',
          author: get(post, 'author', 'createdBy') || "Emily's Team",
          status: get(post, 'status', 'state') || 'draft',
          image: get(post, 'image', 'imageUrl', 'image_url') || '/images/fallback-banner.jpg',
          publishDate: (() => {
            const v = get(post, 'publishDate', 'publish_date', 'date');
            if (!v) return '';
            const d = new Date(v);
            return isNaN(d.getTime()) ? String(v) : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
          })(),
          seoH1: get(post, 'seoH1', 'seo_h1') || '',
          seoH2: get(post, 'seoH2', 'seo_h2') || '',
          metaTitle: get(post, 'metaTitle', 'meta_title', 'title') || '',
          metaKeywords: get(post, 'metaKeywords', 'meta_keywords') || '',
          metaDescription: get(post, 'metaDescription', 'meta_description', 'description') || '',
        };

        console.log('Mapped excerpt:', mapped.excerpt);
        console.log('Full post data:', post);

        setFormData((prev) => ({ ...prev, ...mapped }));
        setImagePreview(mapped.image);
      } catch (err) {
        console.error('Error loading post:', err);
      }
    };

    if (mode === 'edit' && postId) {
      fetchPost(postId);
    }
  }, [mode, postId]);

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  };

  const handleTitleChange = (title: string) => {
    setFormData({
      ...formData,
      title,
      slug: generateSlug(title),
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setFormData({ ...formData, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const endpoint = mode === "add" ? "/api/blogs" : `/api/blogs?id=${postId}`;
      const method = mode === "add" ? "POST" : "PUT";

      const payload = mode === "add" ? formData : { id: postId, ...formData };

      const response = await fetch(endpoint, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to save blog post");
      }

      const data = await response.json();
      
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => {
        router.push("/admin/blog");
      }, 1500);
    } catch (error) {
      setIsSaving(false);
      alert("Error saving blog post: " + (error as Error).message);
      console.error("Save error:", error);
    }
  };

  const handleCancel = () => {
    if (confirm("Are you sure you want to discard changes?")) {
      router.push("/admin/blog");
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
              <div className="flex items-center gap-4">
                <button
                  onClick={() => router.push("/admin/blog")}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    {mode === "add" ? "Add New Post" : "Edit Post"}
                  </h1>
                  <p className="text-sm text-gray-600 mt-1">
                    {mode === "add"
                      ? "Create a new blog post"
                      : "Update blog post details"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleCancel}
                  className="px-6 py-3 border border-gray-300 rounded-xl font-semibold hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#ac6f07] to-[#8d5a06] text-white rounded-xl font-bold hover:shadow-lg transition-all duration-300 disabled:opacity-50"
                >
                  {isSaving ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      {mode === "add" ? "Publish Post" : "Update Post"}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Success Message */}
        {saveSuccess && (
          <div className="mx-6 mt-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <p className="text-green-800 font-semibold">
              Post {mode === "add" ? "created" : "updated"} successfully!
              Redirecting...
            </p>
          </div>
        )}

        {/* Form Content */}
        <main className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content Area */}
            <div className="lg:col-span-2 space-y-6">
              {/* Title */}
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Post Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-lg text-black"
                  placeholder="Enter an engaging title for your post"
                />
              </div>

              {/* Slug */}
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  URL Slug
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">
                    emilysbanquethall.com/blogs/
                  </span>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) =>
                      setFormData({ ...formData, slug: e.target.value })
                    }
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                    placeholder="post-url-slug"
                  />
                </div>
              </div>

              {/* Excerpt */}
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  (Description) *
                </label>
                <div className="border border-gray-300 rounded-xl">
                  <TiptapEditor
                    content={formData.excerpt}
                    onChange={(content) =>
                      setFormData({ ...formData, excerpt: content })
                    }
                    placeholder="Brief description that will appear in blog listings and previews"
                  />
                </div>
              </div>

              {/* SEO Settings Section */}
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-2xl">🔍</span>
                  SEO Settings
                </h3>

                {/* SEO H1 */}
                <div className="mb-4">
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    SEO H1 Heading
                  </label>
                  <input
                    type="text"
                    value={formData.seoH1}
                    onChange={(e) =>
                      setFormData({ ...formData, seoH1: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                    placeholder="Main heading for SEO (H1 tag)"
                  />
                </div>

                {/* SEO H2 */}
                <div className="mb-4">
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    SEO H2 Subheading
                  </label>
                  <input
                    type="text"
                    value={formData.seoH2}
                    onChange={(e) =>
                      setFormData({ ...formData, seoH2: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                    placeholder="Secondary heading for SEO (H2 tag)"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Secondary heading to support your main topic
                  </p>
                </div>

                {/* Meta Title */}
                <div className="mb-4">
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Meta Title *
                  </label>
                  <input
                    type="text"
                    value={formData.metaTitle}
                    onChange={(e) =>
                      setFormData({ ...formData, metaTitle: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                    placeholder="SEO title that appears in search results"
                  />
                </div>

                {/* Meta Keywords */}
                <div className="mb-4">
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Meta Keywords
                  </label>
                  <input
                    type="text"
                    value={formData.metaKeywords}
                    onChange={(e) =>
                      setFormData({ ...formData, metaKeywords: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                    placeholder="keyword1, keyword2, keyword3"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Comma-separated keywords relevant to your post
                  </p>
                </div>

                {/* Meta Description */}
                <div className="mb-0">
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Meta Description *
                  </label>
                  <textarea
                    value={formData.metaDescription}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        metaDescription: e.target.value,
                      })
                    }
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                    placeholder="Brief description that appears in search engine results"
                  />
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Publish Settings */}
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6 sticky top-24">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Publish Settings
                </h3>

                {/* Status */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Status *
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        status: e.target.value as
                          | "published"
                          | "draft",
                      })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>

                {/* Category */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Author */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Author
                  </label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) =>
                      setFormData({ ...formData, author: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                  />
                </div>

                {/* Publish Date - Text Input */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Publish Date *
                  </label>
                  <input
                    type="text"
                    value={formData.publishDate}
                    onChange={(e) =>
                      setFormData({ ...formData, publishDate: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                    placeholder="e.g., Sep 12, 2025"
                  />
                </div>
              </div>

              {/* Featured Image */}
              <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Featured Image
                </h3>

                {/* Image Preview */}
                {imagePreview && (
                  <div className="relative w-full h-48 mb-4 rounded-xl overflow-hidden border-2 border-gray-200 text-black">
                    <Image
                      src={imagePreview}
                      alt="Preview"
                      fill
                      className="object-cover"
                    />
                  </div>
                )}

                {/* Upload Button */}
                <div className="space-y-3">
                  <label className="cursor-pointer block">
                    <div className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors text-black">
                      <Upload className="w-5 h-5" />
                      <span className="font-semibold">Upload Image</span>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>

                  {/* Or URL Input */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-2">
                      Or paste image URL:
                    </label>
                    <input
                      type="text"
                      value={formData.image}
                      onChange={(e) => {
                        setFormData({ ...formData, image: e.target.value });
                        setImagePreview(e.target.value);
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                      placeholder="/images/your-image.jpg"
                    />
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

export default AdminBlogForm;
