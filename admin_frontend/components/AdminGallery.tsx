"use client";

import React, { useState, useEffect, useCallback } from "react";
import AdminSidebar from "./AdminSidebar";
import Image from "next/image";
import {
  Upload,
  Search,
  Filter,
  Trash2,
  Edit,
  Eye,
  X,
  Plus,
  CheckCircle,
  Image as ImageIcon,
  FolderOpen, 
  Download,
  Loader,
} from "lucide-react";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:4000";

// Helper to build image URLs consistently (mirrors BlogSection logic)
const getImageUrl = (imagePath: string): string => {
  if (!imagePath || imagePath.trim() === "") return "/images/placeholder.jpg";
  if (imagePath.startsWith("data:image/")) return imagePath;
  if (imagePath.startsWith("http://") || imagePath.startsWith("https://"))
    return imagePath;
  if (imagePath.startsWith("/images/") || imagePath.startsWith("/public/"))
    return imagePath;
  if (imagePath.startsWith("uploads/") || imagePath.startsWith("/uploads/")) {
    const cleanPath = imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
    return `${BACKEND_URL}${cleanPath}`;
  }
  const cleanPath = imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
  return `${BACKEND_URL}${cleanPath}`;
};

interface Category {
  _id: string;
  title: string;
  image: string;
  isActive: boolean;
}

interface GalleryImage {
  _id: string;
  image: string;
  title: string;
  category: string;
  createdAt: string;
  size?: string;
  dimensions?: string;
}

const AdminGallery = () => {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showPreview, setShowPreview] = useState<GalleryImage | null>(null);
  const [uploadFiles, setUploadFiles] = useState<File[]>([]);
  const [uploadCategory, setUploadCategory] = useState("");
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [error, setError] = useState("");

  // Fetch categories from backend
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/categories`);
        if (response.ok) {
          const data = await response.json();
          const fetchedCategories = data.data || [];
          setCategories(fetchedCategories);
          if (fetchedCategories.length > 0 && !uploadCategory) {
            setUploadCategory(fetchedCategories[0].title);
          }
        }
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      }
    };
    fetchCategories();
  }, []);

  // Fetch gallery images from backend
  const fetchImages = useCallback(
    async (category?: string) => {
      try {
        setLoading(true);
        const filterCategory =
          category !== undefined ? category : categoryFilter;
        const url =
          filterCategory === "All"
            ? `${BACKEND_URL}/api/gallery`
            : `${BACKEND_URL}/api/gallery?category=${encodeURIComponent(
                filterCategory
              )}`;

        console.log("Fetching images from:", url);
        const response = await fetch(url);
        if (response.ok) {
          const data = await response.json();
          console.log("Fetched images:", data.data?.length || 0);
          const fetchedImages = (data.data || []).map((img: GalleryImage) => ({
            ...img,
            image: getImageUrl(img.image),
          }));
          setImages(fetchedImages);
        } else {
          const errorText = await response.text();
          console.error("Failed to fetch gallery images:", errorText);
          setError("Failed to fetch gallery images");
        }
      } catch (error) {
        console.error("Failed to fetch gallery images:", error);
        setError("Failed to fetch gallery images");
      } finally {
        setLoading(false);
      }
    },
    [categoryFilter]
  );

  useEffect(() => {
    fetchImages();
  }, [fetchImages]);

  const filteredImages = images.filter((image) => {
    const matchesSearch =
      image.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      image.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      categoryFilter === "All" || image.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const toggleSelectImage = (id: string) => {
    if (selectedImages.includes(id)) {
      setSelectedImages(selectedImages.filter((imgId) => imgId !== id));
    } else {
      setSelectedImages([...selectedImages, id]);
    }
  };

  const toggleSelectAll = () => {
    if (selectedImages.length === filteredImages.length) {
      setSelectedImages([]);
    } else {
      setSelectedImages(filteredImages.map((img) => img._id));
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setUploadFiles([...uploadFiles, ...files]);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    setUploadFiles([...uploadFiles, ...files]);
  };

  const removeUploadFile = (index: number) => {
    setUploadFiles(uploadFiles.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (uploadFiles.length === 0 || !uploadCategory) {
      alert("Please select files and a category");
      return;
    }

    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("category", uploadCategory);

      // Append all files with the same field name 'images' for array handling
      uploadFiles.forEach((file) => {
        formData.append("images", file);
      });

      const response = await fetch(`${BACKEND_URL}/api/gallery/multiple`, {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const result = await response.json();
        console.log("Upload successful:", result);
        console.log("Uploaded images:", result.data);
        console.log("Uploaded category:", uploadCategory);

        setUploadFiles([]);
        setShowUploadModal(false);

        // Set filter to "All" first to show all images including newly uploaded ones
        setCategoryFilter("All");

        // Refetch all images after a short delay to ensure backend has processed
        setTimeout(async () => {
          await fetchImages("All");
        }, 300);

        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        const errorData = await response.json();
        setError(errorData.message || "Failed to upload images");
      }
    } catch (error) {
      console.error("Upload error:", error);
      setError("Failed to upload images");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this image?")) {
      try {
        const response = await fetch(`${BACKEND_URL}/api/gallery/${id}`, {
          method: "DELETE",
        });

        if (response.ok) {
          setImages(images.filter((img) => img._id !== id));
          setSelectedImages(selectedImages.filter((imgId) => imgId !== id));
          setSaveSuccess(true);
          setTimeout(() => setSaveSuccess(false), 3000);
        } else {
          alert("Failed to delete image");
        }
      } catch (error) {
        console.error("Delete error:", error);
        alert("Failed to delete image");
      }
    }
  };

  const handleBulkDelete = async () => {
    if (
      confirm(
        `Are you sure you want to delete ${selectedImages.length} images?`
      )
    ) {
      try {
        const response = await fetch(`${BACKEND_URL}/api/gallery/bulk`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ ids: selectedImages }),
        });

        if (response.ok) {
          setImages(images.filter((img) => !selectedImages.includes(img._id)));
          setSelectedImages([]);
          setSaveSuccess(true);
          setTimeout(() => setSaveSuccess(false), 3000);
        } else {
          alert("Failed to delete images");
        }
      } catch (error) {
        console.error("Bulk delete error:", error);
        alert("Failed to delete images");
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
                <h1 className="text-2xl font-bold text-gray-900">
                  Gallery Management
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Upload, organize, and manage your event photos
                </p>
              </div>
              <button
                onClick={() => setShowUploadModal(true)}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#ac6f07] to-[#8d5a06] text-white rounded-xl font-bold hover:shadow-lg transition-all duration-300"
              >
                <Plus className="w-5 h-5" />
                Upload Images
              </button>
            </div>
          </div>
        </header>

        {/* Success Message */}
        {saveSuccess && (
          <div className="mx-6 mt-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <p className="text-green-800 font-semibold">
              Operation completed successfully!
            </p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mx-6 mt-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
            <X className="w-5 h-5 text-red-600" />
            <p className="text-red-800 font-semibold">{error}</p>
            <button
              onClick={() => setError("")}
              className="ml-auto p-1 hover:bg-red-100 rounded"
            >
              <X className="w-4 h-4 text-red-600" />
            </button>
          </div>
        )}

        {/* Content */}
        <main className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#ac6f07]/10 rounded-lg flex items-center justify-center">
                  <ImageIcon className="w-6 h-6 text-[#ac6f07]" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {images.length}
                  </p>
                  <p className="text-sm text-gray-600">Total Images</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FolderOpen className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {categories.length - 1}
                  </p>
                  <p className="text-sm text-gray-600">Categories</p>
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
                    {selectedImages.length}
                  </p>
                  <p className="text-sm text-gray-600">Selected</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Download className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {images
                      .reduce((sum, img) => {
                        if (img.size) {
                          const sizeMatch = img.size.match(/(\d+\.?\d*)/);
                          return (
                            sum + (sizeMatch ? parseFloat(sizeMatch[1]) : 0)
                          );
                        }
                        return sum;
                      }, 0)
                      .toFixed(1)}{" "}
                    MB
                  </p>
                  <p className="text-sm text-gray-600">Total Size</p>
                </div>
              </div>
            </div>
          </div>

          {/* Filters and Actions */}
          <div className="bg-white rounded-xl shadow-md border border-gray-100 mb-6">
            <div className="p-6">
              <div className="flex flex-wrap gap-4 items-center justify-between">
                {/* Search */}
                <div className="flex-1 min-w-[300px]">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search images..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                    />
                  </div>
                </div>

                {/* Category Filter */}
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                >
                  <option value="All">All</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat.title}>
                      {cat.title}
                    </option>
                  ))}
                </select>

                {/* Bulk Actions */}
                {selectedImages.length > 0 && (
                  <button
                    onClick={handleBulkDelete}
                    className="px-4 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 flex items-center gap-2 font-semibold"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete ({selectedImages.length})
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Gallery Grid */}
          <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
            {/* Select All */}
            <div className="mb-6 flex items-center gap-2">
              <input
                type="checkbox"
                checked={
                  selectedImages.length === filteredImages.length &&
                  filteredImages.length > 0
                }
                onChange={toggleSelectAll}
                className="w-4 h-4 text-[#ac6f07] border-gray-300 rounded focus:ring-[#ac6f07]"
              />
              <span className="text-sm font-semibold text-gray-700">
                Select All ({filteredImages.length} images)
              </span>
            </div>

            {/* Loading State */}
            {loading ? (
              <div className="flex justify-center py-20">
                <Loader className="w-8 h-8 animate-spin text-[#ac6f07]" />
              </div>
            ) : (
              <>
                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredImages.map((image) => (
                    <div
                      key={image._id}
                      className={`group relative rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                        selectedImages.includes(image._id)
                          ? "border-[#ac6f07] shadow-lg"
                          : "border-gray-200 hover:border-gray-300 hover:shadow-md"
                      }`}
                    >
                      {/* Checkbox */}
                      <div className="absolute top-3 left-3 z-10">
                        <input
                          type="checkbox"
                          checked={selectedImages.includes(image._id)}
                          onChange={() => toggleSelectImage(image._id)}
                          className="w-5 h-5 text-[#ac6f07] border-2 border-white rounded shadow-lg focus:ring-[#ac6f07]"
                        />
                      </div>

                      {/* Image */}
                      <div className="relative aspect-square">
                        <Image
                          src={image.image}
                          alt={image.title}
                          fill
                          className="object-cover"
                          unoptimized
                          onError={(e) => {
                            const target = e.currentTarget as HTMLImageElement;
                            if (!target.dataset.fallback) {
                              target.src = "/images/placeholder.jpg";
                              target.dataset.fallback = "1";
                            }
                          }}
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                          <button
                            onClick={() => setShowPreview(image)}
                            className="p-2 bg-white rounded-lg hover:bg-gray-100 transition-colors"
                            title="View"
                          >
                            <Eye className="w-5 h-5 text-gray-900" />
                          </button>
                          <button
                            onClick={() => handleDelete(image._id)}
                            className="p-2 bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-5 h-5 text-white" />
                          </button>
                        </div>
                      </div>

                      {/* Info */}
                      <div className="p-4 bg-white">
                        <h3 className="font-bold text-sm text-gray-900 mb-1 truncate">
                          {image.title}
                        </h3>
                        <p className="text-xs text-gray-500 mb-2">
                          {image.category}
                        </p>
                        <div className="flex items-center justify-between text-xs text-gray-400">
                          <span>{image.size || "N/A"}</span>
                          <span>
                            {new Date(image.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* No Results */}
                {filteredImages.length === 0 && (
                  <div className="text-center py-20">
                    <ImageIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600 text-xl font-semibold">
                      No images found
                    </p>
                    <p className="text-gray-400 mt-2">
                      Try adjusting your search or filters
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </main>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white z-10">
              <h2 className="text-2xl font-bold text-gray-900">
                Upload Images
              </h2>
              <button
                onClick={() => {
                  setShowUploadModal(false);
                  setUploadFiles([]);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Category Selection */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-black mb-2">
                  Category *
                </label>
                <select
                  value={uploadCategory}
                  onChange={(e) => setUploadCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-black rounded-xl focus:ring-2 focus:ring-[#ac6f07] focus:border-transparent text-black"
                  required
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat.title}>
                      {cat.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Drop Zone */}
              <div
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-[#ac6f07] transition-colors cursor-pointer"
              >
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-700 font-semibold mb-2">
                  Drop images here or click to browse
                </p>
                <p className="text-gray-500 text-sm mb-4">
                  Supports: JPG, PNG, WebP. Max 5MB per file
                </p>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#ac6f07] text-white rounded-xl font-bold hover:bg-[#8d5a06] cursor-pointer"
                >
                  <Plus className="w-5 h-5" />
                  Select Files
                </label>
              </div>

              {/* Selected Files */}
              {uploadFiles.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-bold text-gray-900 mb-4">
                    Selected Files ({uploadFiles.length})
                  </h3>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {uploadFiles.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <ImageIcon className="w-5 h-5 text-gray-400" />
                          <div>
                            <p className="text-sm font-semibold text-gray-900">
                              {file.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {(file.size / (1024 * 1024)).toFixed(2)} MB
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => removeUploadFile(index)}
                          className="p-2 hover:bg-red-100 rounded-lg text-red-600"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-gray-200 flex items-center justify-end gap-4 sticky bottom-0 bg-white">
              <button
                onClick={() => {
                  setShowUploadModal(false);
                  setUploadFiles([]);
                }}
                className="px-6 py-3 border border-gray-300 rounded-xl font-semibold hover:bg-gray-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleUpload}
                disabled={
                  uploadFiles.length === 0 || !uploadCategory || uploading
                }
                className="px-6 py-3 bg-gradient-to-r from-[#ac6f07] to-[#8d5a06] text-white rounded-xl font-bold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {uploading ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    Upload {uploadFiles.length}{" "}
                    {uploadFiles.length === 1 ? "Image" : "Images"}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {showPreview && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setShowPreview(null)}
        >
          <button
            onClick={() => setShowPreview(null)}
            className="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <div
            className="max-w-5xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[70vh]">
              <Image
                src={showPreview.image}
                alt={showPreview.title}
                fill
                className="object-contain"
                unoptimized
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  if (!target.dataset.fallback) {
                    target.src = "/images/placeholder.jpg";
                    target.dataset.fallback = "1";
                  }
                }}
              />
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-b-xl">
              <h3 className="text-2xl font-bold text-white mb-2">
                {showPreview.title}
              </h3>
              <div className="flex flex-wrap gap-4 text-white/80 text-sm">
                <span>Category: {showPreview.category}</span>
                {showPreview.size && (
                  <>
                    <span>•</span>
                    <span>Size: {showPreview.size}</span>
                  </>
                )}
                {showPreview.dimensions && (
                  <>
                    <span>•</span>
                    <span>Dimensions: {showPreview.dimensions}</span>
                  </>
                )}
                <span>•</span>
                <span>
                  Uploaded:{" "}
                  {new Date(showPreview.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminGallery;
