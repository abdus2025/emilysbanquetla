"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  Users,
  Image as ImageIcon,
  FileText,
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Mail,
  Phone,
  HelpCircle,
  Briefcase,
  Layers,
  BarChart,
} from "lucide-react";

interface MenuItem {
  name: string;
  icon: React.ReactNode;
  href: string;
  badge?: string;
  subItems?: { name: string; href: string }[];
}

const AdminSidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const menuItems: MenuItem[] = [
    {
      name: "Dashboard",
      icon: <LayoutDashboard className="w-5 h-5" />,
      href: "/admin/dashboard",
    },

    {
      name: "Bookings",
      icon: <Calendar className="w-5 h-5" />,
      href: "/admin/bookings",
      badge: "",
    },

    {
      name: "Categories",
      icon: <Layers className="w-5 h-5" />,
      href: "/admin/categories",
      subItems: [{ name: "All Categories", href: "/admin/categories" }],
    },

    {
      name: "Gallery",
      icon: <ImageIcon className="w-5 h-5" />,
      href: "/admin/gallery",
      subItems: [{ name: "All Images", href: "/admin/gallery" }],
    },

    {
      name: "Services",
      icon: <Briefcase className="w-5 h-5" />,
      href: "/admin/services",
      subItems: [{ name: "All Services", href: "/admin/services" }],
    },

    {
      name: "Blog",
      icon: <FileText className="w-5 h-5" />,
      href: "/admin/blog",
      subItems: [{ name: "All Posts", href: "/admin/blog" }],
    },

    {
      name: "FAQ",
      icon: <HelpCircle className="w-5 h-5" />,
      href: "/admin/faqs",
      subItems: [{ name: "All FAQs", href: "/admin/faqs" }],
    },

    {
      name: "Testimonials",
      icon: <MessageSquare className="w-5 h-5" />,
      href: "/admin/testimonials",
      subItems: [{ name: "All Testimonials", href: "/admin/testimonials" }],
    },

    {
      name: "Inquiries",
      icon: <Mail className="w-5 h-5" />,
      href: "/admin/inquiries",
      badge: "",
    },

    {
      name: "Settings",
      icon: <Settings className="w-5 h-5" />,
      href: "/admin/settings",
    },
  ];

  const toggleExpanded = (itemName: string) => {
    if (expandedItems.includes(itemName)) {
      setExpandedItems(expandedItems.filter((item) => item !== itemName));
    } else {
      setExpandedItems([...expandedItems, itemName]);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    router.push("/admin/login");
  };

  const isActive = (href: string) => pathname === href;
  const isParentActive = (item: MenuItem) => {
    if (isActive(item.href)) return true;
    if (item.subItems) {
      return item.subItems.some((subItem) => isActive(subItem.href));
    }
    return false;
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-[#ac6f07] text-white rounded-lg shadow-lg"
      >
        {isMobileMenuOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Menu className="w-6 h-6" />
        )}
      </button>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen w-64 bg-white border-r border-gray-200 transition-transform duration-300 ${
          isMobileMenuOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-center border-b border-gray-200 bg-gradient-to-r from-[#ac6f07] to-[#8d5a06] px-4">
          <Link href="/admin/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center p-1">
              <Image
                src="/images/logo.png"
                alt="Emily's Logo"
                width={32}
                height={32}
                className="object-contain"
                unoptimized
              />
            </div>
            <span className="text-white font-bold text-lg">Emily's Admin</span>
          </Link>
        </div>

        {/* Admin Info */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#ac6f07] to-[#8d5a06] rounded-full flex items-center justify-center text-white font-bold text-lg">
              A
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">Admin User</p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {menuItems.map((item) => (
            <div key={item.name}>
              <div
                className={`group relative flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer ${
                  isParentActive(item)
                    ? "bg-gradient-to-r from-[#ac6f07] to-[#8d5a06] text-white shadow-lg"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                onClick={() => {
                  if (item.subItems) {
                    toggleExpanded(item.name);
                  } else {
                    router.push(item.href);
                    setIsMobileMenuOpen(false);
                  }
                }}
              >
                <div className="flex items-center gap-3 flex-1">
                  <span
                    className={`transition-colors ${
                      isParentActive(item)
                        ? "text-white"
                        : "text-gray-500 group-hover:text-[#ac6f07]"
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span className="font-semibold text-sm">{item.name}</span>
                </div>

                {item.badge && (
                  <span
                    className={`px-2 py-1 text-xs font-bold rounded-full ${
                      isParentActive(item)
                        ? "bg-white text-[#ac6f07]"
                        : "bg-[#ac6f07] text-white"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}

                {item.subItems && (
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expandedItems.includes(item.name) ? "rotate-180" : ""
                    }`}
                  />
                )}
              </div>

              {/* Sub Items */}
              {item.subItems && expandedItems.includes(item.name) && (
                <div className="ml-4 mt-1 space-y-1">
                  {item.subItems.map((subItem) => (
                    <Link
                      key={subItem.href}
                      href={subItem.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block px-4 py-2 rounded-lg text-sm transition-colors ${
                        isActive(subItem.href)
                          ? "bg-[#ac6f07]/10 text-[#ac6f07] font-semibold"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {subItem.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors font-semibold cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default AdminSidebar;
