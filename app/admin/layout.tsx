"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, Users, FileText, Bell, Image, MessageSquare, 
  Award, Settings, LogOut, Menu, X, BookOpen, ChevronDown, Sun, Moon,
  Search, User as UserIcon, Globe, Layers
} from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [adminUser, setAdminUser] = useState<any>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('adminToken');
    const user = localStorage.getItem('adminUser');
    
    // If not on login page and not authenticated, redirect to login
    if (pathname !== '/admin' && !token) {
      router.push('/admin');
      return;
    }
    
    if (user) {
      setAdminUser(JSON.parse(user));
    }
  }, [pathname, router]);

  const menuItems = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard, badge: null, color: 'blue' },
    { name: 'CMS', href: '/admin/cms', icon: Layers, badge: 'new', color: 'violet' },
    { name: 'Admissions', href: '/admin/admissions', icon: Users, badge: 'new', color: 'cyan' },
    { name: 'News Posts', href: '/admin/news', icon: FileText, badge: null, color: 'green' },
    { name: 'Notices', href: '/admin/notices', icon: Bell, badge: null, color: 'orange' },
    { name: 'Gallery', href: '/admin/gallery', icon: Image, badge: null, color: 'purple' },
    { name: 'Messages', href: '/admin/messages', icon: MessageSquare, badge: 'new', color: 'pink' },
    { name: 'Results', href: '/admin/results', icon: Award, badge: null, color: 'indigo' },
    { name: 'Website', href: '/admin/website', icon: Globe, badge: null, color: 'teal' },
    { name: 'Settings', href: '/admin/settings', icon: Settings, badge: null, color: 'gray' },
  ];

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    router.push('/admin');
  };

  // If on login page, just render children without admin layout
  if (pathname === '/admin') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 z-40 h-screen transition-all duration-300 ${isSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0 lg:w-20'} bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 shadow-2xl`}>
        <div className="h-full flex flex-col relative">
          {/* Decorative Background */}
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="absolute top-0 left-0 w-40 h-40 bg-blue-500 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-purple-500 rounded-full blur-3xl"></div>
          </div>

          {/* Logo */}
          <div className="relative z-10 flex items-center justify-between p-5 border-b border-slate-700/50">
            <Link href="/admin/dashboard" className="flex items-center space-x-3 group">
              <div className="w-11 h-11 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              {isSidebarOpen && (
                <div>
                  <span className="text-white font-bold text-lg block">Jamia Dinia</span>
                  <span className="text-gray-400 text-xs">Admin Panel</span>
                </div>
              )}
            </Link>
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden text-white hover:bg-slate-700 p-2 rounded-lg transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="relative z-10 flex-1 p-3 space-y-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg scale-105'
                      : 'text-gray-300 hover:bg-slate-700/50 hover:text-white hover:scale-102'
                  }`}
                  title={!isSidebarOpen ? item.name : ''}
                >
                  <div className="flex items-center space-x-3">
                    <item.icon className={`w-5 h-5 ${isActive ? 'animate-pulse' : ''}`} />
                    {isSidebarOpen && <span className="font-medium">{item.name}</span>}
                  </div>
                  {isSidebarOpen && item.badge && (
                    <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full font-semibold">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* User Info & Logout */}
          <div className="relative z-10 p-4 border-t border-slate-700/50 space-y-2">
            {isSidebarOpen && adminUser && (
              <div className="bg-slate-700/30 rounded-lg p-3 mb-2">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {adminUser.name?.charAt(0) || 'A'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{adminUser.name || 'Admin'}</p>
                    <p className="text-gray-400 text-xs truncate">{adminUser.role || 'Super Admin'}</p>
                  </div>
                </div>
              </div>
            )}
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 w-full transition-all"
              title={!isSidebarOpen ? 'Logout' : ''}
            >
              <LogOut className="w-5 h-5" />
              {isSidebarOpen && <span className="font-medium">Logout</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${isSidebarOpen ? 'lg:ml-64' : 'lg:ml-20'}`}>
        {/* Top Bar */}
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-30 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
              >
                <Menu className="w-6 h-6" />
              </button>
              
              {/* Breadcrumb */}
              <div className="hidden md:flex items-center space-x-2 text-sm">
                <span className="text-gray-400">Admin</span>
                <span className="text-gray-400">/</span>
                <span className="text-gray-900 font-medium capitalize">
                  {pathname.split('/').pop() || 'Dashboard'}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {/* Search */}
              <button className="hidden md:flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition">
                <Search className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">Search...</span>
                <kbd className="px-2 py-0.5 bg-white border border-gray-300 rounded text-xs">⌘K</kbd>
              </button>

              {/* Theme Toggle */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Notifications */}
              <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* User Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-3 px-3 py-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium text-gray-900">{adminUser?.name || 'Admin'}</p>
                    <p className="text-xs text-gray-500">{adminUser?.role || 'Super Admin'}</p>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {adminUser?.name?.charAt(0) || 'A'}
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>

                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1">
                    <Link href="/admin/settings" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      <UserIcon className="w-4 h-4 mr-2" />
                      Profile
                    </Link>
                    <Link href="/admin/settings" className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </Link>
                    <hr className="my-1" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="min-h-[calc(100vh-73px)]">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-auto">
          <div className="px-6 py-4">
            <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-600 gap-3">
              <p>&copy; {new Date().getFullYear()} Jamia Dinia Moulvibazar. All rights reserved.</p>
              <a 
                href="https://www.professionit.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-purple-600 transition-colors group"
              >
                <span className="text-gray-500">Developed by</span>
                <span className="font-semibold text-purple-600 group-hover:text-purple-700">Profession IT Agency</span>
              </a>
            </div>
            <div className="text-center mt-2 pt-2 border-t border-gray-100">
              <p className="text-xs text-gray-500">
                Developer: <span className="text-gray-600 font-medium">চৌধুরী মাশকুর সালাম</span>
                {' '}<span className="text-gray-300">•</span>{' '}
                <a 
                  href="https://www.professionit.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 transition-colors hover:underline"
                >
                  www.professionit.com
                </a>
              </p>
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
