"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import AdminSidebar from "@/components/AdminSidebar";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Upload,
  X,
  Loader,
} from "lucide-react";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:4000";

interface Category {
  _id: string;
  title: string;
  image: string;
  isActive: boolean;
  order: number;
  createdAt: string;
}

const AdminCategories = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(12);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
  });

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/categories`);
        if (response.ok) {
          const data = await response.json();

          const categoriesWithFullUrls = (data.data || []).map(
            (cat: Category) => ({
              ...cat,
              image: cat.image.startsWith("http")
                ? cat.image
                : `${BACKEND_URL}${cat.image}`,
            })
          );

          setCategories(categoriesWithFullUrls);
        }
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  // Filter
  const filteredCategories = categories.filter((c) =>
    c.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filteredCategories.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentCategories = filteredCategories.slice(startIndex, endIndex);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

  const handleAddOrUpdate = async () => {
    if (!formData.title.trim()) {
      alert("Title is required");
      return;
    }

    if (!editingId && !imageFile) {
      alert("Image is required for new categories");
      return;
    }

    setSubmitting(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("title", formData.title);
      if (imageFile) {
        formDataToSend.append("image", imageFile);
      }

      const url = editingId
        ? `${BACKEND_URL}/api/categories/${editingId}`
        : `${BACKEND_URL}/api/categories`;

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        body: formDataToSend,
      });

      if (response.ok) {
        const result = await response.json();
        const categoryWithFullUrl = {
          ...result.data,
          image: result.data.image.startsWith("http")
            ? result.data.image
            : `${BACKEND_URL}${result.data.image}`,
        };

        if (editingId) {
          setCategories(
            categories.map((c) =>
              c._id === editingId ? categoryWithFullUrl : c
            )
          );
        } else {
          setCategories([...categories, categoryWithFullUrl]);
        }

        setFormData({ title: "" });
        setImageFile(null);
        setImagePreview(null);
        setEditingId(null);
        setIsAdding(false);
      } else {
        alert("Failed to save category");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error saving category");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (category: Category) => {
    setEditingId(category._id);
    setFormData({ title: category.title });
    setImagePreview(category.image);
    setImageFile(null);
    setIsAdding(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`Delete category "${title}"? This cannot be undone.`)) {
      try {
        const response = await fetch(`${BACKEND_URL}/api/categories/${id}`, {
          method: "DELETE",
        });

        if (response.ok) {
          setCategories(categories.filter((c) => c._id !== id));
        }
      } catch (error) {
        console.error("Error deleting:", error);
      }
    }
  };

  const toggleActive = async (id: string, isCurrentlyActive: boolean) => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/categories/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !isCurrentlyActive }),
      });

      if (response.ok) {
        const result = await response.json();
        const categoryWithFullUrl = {
          ...result.data,
          image: result.data.image.startsWith("http")
            ? result.data.image
            : `${BACKEND_URL}${result.data.image}`,
        };

        setCategories(
          categories.map((c) => (c._id === id ? categoryWithFullUrl : c))
        );
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />

      <div className="flex-1 lg:ml-64">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Categories Management
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Organize event types and categories
                </p>
              </div>
              {!isAdding && (
                <button
                  onClick={() => setIsAdding(true)}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#ac6f07] to-[#8d5a06] text-white rounded-xl font-bold hover:shadow-lg transition-all duration-300"
                >
                  <Plus className="w-5 h-5" />
                  Add Category
                </button>
              )}
            </div>
          </div>
        </header>

        <main className="p-6">
          {/* Add/Edit Form */}
          {isAdding && (
            <div className="bg-white rounded-xl shadow-md border border-gray-100 mb-8 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                {editingId ? "Edit Category" : "Add New Category"}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    placeholder="e.g., Weddings"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] text-black"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category Image {editingId ? "" : "*"}
                  </label>
                  <div className="flex items-center gap-6">
                    {imagePreview ? (
                      <div className="relative">
                        <Image
                          src={imagePreview}
                          alt="Preview"
                          className="w-48 h-48 object-cover rounded-xl shadow-md"
                          unoptimized
                          height={200}
                          width={200}
                        />
                        <button
                          onClick={() => {
                            setImagePreview(null);
                            setImageFile(null);
                          }}
                          className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="w-48 h-48 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center">
                        <Upload className="w-12 h-12 text-gray-400" />
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="file:px-5 file:py-3 file:rounded-xl file:border-0 file:bg-[#ac6f07] file:text-white hover:file:bg-[#8d5a06]"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  onClick={handleAddOrUpdate}
                  disabled={submitting}
                  className="px-6 py-3 bg-gradient-to-r from-[#ac6f07] to-[#8d5a06] text-white rounded-xl font-bold hover:shadow-lg disabled:opacity-50"
                >
                  {submitting ? "Saving..." : editingId ? "Update" : "Add"}{" "}
                  Category
                </button>
                <button
                  onClick={() => {
                    setIsAdding(false);
                    setEditingId(null);
                    setFormData({ title: "" });
                    setImageFile(null);
                    setImagePreview(null);
                  }}
                  disabled={submitting}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-300 disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Search */}
          <div className="bg-white rounded-xl shadow-md border border-gray-100 mb-6">
            <div className="p-6">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search categories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] text-black"
                />
              </div>
            </div>
          </div>

          {/* Categories Grid */}
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader className="w-8 h-8 animate-spin text-[#ac6f07]" />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {currentCategories.map((category) => (
                  <div
                    key={category._id}
                    className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group"
                  >
                    <div className="relative">
                      <Image
                        src={category.image || "/placeholder.jpg"}
                        alt={category.title}
                        width={400}
                        height={224}
                        className="w-full h-56 object-cover"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300" />
                      <div className="absolute top-4 right-4">
                        <button
                          onClick={() =>
                            toggleActive(category._id, category.isActive)
                          }
                          className={`px-3 py-1 rounded-full text-xs font-bold ${
                            category.isActive
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {category.isActive ? "Active" : "Hidden"}
                        </button>
                      </div>
                    </div>

                    <div className="p-5">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {category.title}
                      </h3>

                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleEdit(category)}
                          className="p-2 hover:bg-green-50 rounded-lg text-green-600"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() =>
                            handleDelete(category._id, category.title)
                          }
                          className="p-2 hover:bg-red-50 rounded-lg text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {currentCategories.length === 0 && !loading && (
                <div className="text-center py-12">
                  <p className="text-gray-500">No categories found</p>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-10 flex justify-center gap-2">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="p-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`px-4 py-2 rounded-lg font-semibold ${
                        currentPage === i + 1
                          ? "bg-[#ac6f07] text-white"
                          : "border hover:bg-gray-50"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() =>
                      setCurrentPage(Math.min(totalPages, currentPage + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="p-2 border rounded-lg hover:bg-gray-50 disabled:opacity-50"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminCategories;
