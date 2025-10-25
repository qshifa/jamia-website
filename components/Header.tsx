"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, BookOpen, Phone, Mail, Heart, ChevronDown, Home, Info, Target, GraduationCap, Newspaper, Image, MessageSquare, ClipboardCheck, Trophy, Users, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { madrasahInfo } from '@/lib/data';

interface CMSContent {
  site_name: string;
  tagline: string;
  logo_url: string;
  email: string;
  phone: string;
  whatsapp_url: string;
  show_top_bar: string;
  show_donate_button: string;
  donate_url: string;
}

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [closeTimeout, setCloseTimeout] = useState<NodeJS.Timeout | null>(null);
  const pathname = usePathname();
  const [cmsContent, setCmsContent] = useState<CMSContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (closeTimeout) clearTimeout(closeTimeout);
    };
  }, [closeTimeout]);

  // Fetch CMS content
  useEffect(() => {
    const fetchCMSContent = async () => {
      try {
        const response = await fetch('/api/cms?section=header');
        const data = await response.json();
        
        if (data.success) {
          const contentObj: any = {};
          data.content.forEach((item: any) => {
            contentObj[item.content_key] = item.content_value;
          });
          setCmsContent(contentObj as CMSContent);
        }
      } catch (error) {
        console.error('Error fetching header CMS content:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCMSContent();
  }, []);

  const handleMouseEnter = (name: string) => {
    if (closeTimeout) {
      clearTimeout(closeTimeout);
      setCloseTimeout(null);
    }
    setOpenDropdown(name);
  };

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => {
      setOpenDropdown(null);
    }, 150); // 150ms delay before closing
    setCloseTimeout(timeout);
  };

  const navLinks = [
    { 
      name: 'Home', 
      href: '/', 
      icon: Home 
    },
    {
      name: 'About',
      icon: Info,
      dropdown: [
        { name: 'About Us', href: '/about', icon: Info },
        { name: 'Mission & Vision', href: '/mission-vision', icon: Target },
        { name: 'Management', href: '/management', icon: Users },
      ]
    },
    { 
      name: 'Admission', 
      href: '/admission', 
      icon: GraduationCap 
    },
    { 
      name: 'Classes', 
      href: '/classes', 
      icon: BookOpen 
    },
    {
      name: 'Media',
      icon: Newspaper,
      dropdown: [
        { name: 'News', href: '/news', icon: Newspaper },
        { name: 'Notices', href: '/notices', icon: Bell },
        { name: 'Gallery', href: '/gallery', icon: Image },
      ]
    },
    { 
      name: 'Results', 
      href: '/results', 
      icon: Trophy 
    },
    { 
      name: 'Contact', 
      href: '/contact', 
      icon: MessageSquare 
    },
  ];

  // Use CMS content or fallback to madrasahInfo
  const siteName = cmsContent?.site_name || madrasahInfo.name;
  const tagline = cmsContent?.tagline || madrasahInfo.tagline;
  const logoUrl = cmsContent?.logo_url || '';
  const email = cmsContent?.email || madrasahInfo.email;
  const phone = cmsContent?.phone || madrasahInfo.phone;
  const whatsappUrl = cmsContent?.whatsapp_url || madrasahInfo.whatsapp;
  const showTopBar = cmsContent?.show_top_bar !== 'false';
  const showDonateButton = cmsContent?.show_donate_button !== 'false';
  const donateUrl = cmsContent?.donate_url || '/donate';

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Top Bar */}
      {showTopBar && (
      <div className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white py-2.5 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto flex flex-wrap justify-between items-center text-xs md:text-sm relative z-10">
          <div className="flex items-center space-x-3 md:space-x-6">
            <a href={`mailto:${email}`} className="flex items-center hover:text-yellow-300 transition-colors group">
              <Mail className="w-3.5 h-3.5 md:w-4 md:h-4 mr-1.5 group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline">{email}</span>
              <span className="sm:hidden">Email</span>
            </a>
            <a href={`tel:${phone}`} className="flex items-center hover:text-yellow-300 transition-colors group">
              <Phone className="w-3.5 h-3.5 md:w-4 md:h-4 mr-1.5 group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline">{phone}</span>
              <span className="sm:hidden">Call</span>
            </a>
          </div>
          <div className="flex items-center space-x-4">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-yellow-300 transition-colors px-3 py-1 bg-white/10 rounded-full hover:bg-white/20 group">
              <Phone className="w-3.5 h-3.5 md:w-4 md:h-4 mr-1.5 group-hover:scale-110 transition-transform" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
      )}

      {/* Main Header */}
      <header className={`transition-all duration-300 ${isScrolled ? 'bg-white shadow-2xl' : 'bg-white/95 backdrop-blur-md shadow-md'}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              {logoUrl ? (
                <div className="group-hover:scale-105 transition-all duration-300">
                  <img 
                    src={logoUrl} 
                    alt={siteName} 
                    className="h-12 md:h-14 object-contain"
                  />
                </div>
              ) : (
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shadow-lg">
                  <BookOpen className="w-7 h-7 text-white" />
                </div>
              )}
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">{siteName}</h1>
                <p className="text-xs text-purple-600 font-semibold">{tagline}</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = link.href ? pathname === link.href : false;
                
                if (link.dropdown) {
                  return (
                    <div 
                      key={link.name} 
                      className="relative"
                      onMouseEnter={() => handleMouseEnter(link.name)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <button className={`px-4 py-2.5 text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all font-medium flex items-center gap-1.5 ${
                        link.dropdown.some(item => pathname === item.href) ? 'text-emerald-600 bg-emerald-50' : ''
                      }`}>
                        {link.icon && <link.icon className="w-4 h-4" />}
                        {link.name}
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          openDropdown === link.name ? 'rotate-180' : ''
                        }`} />
                      </button>
                      {openDropdown === link.name && (
                        <div 
                          className="absolute top-full left-0 pt-1 z-50"
                          onMouseEnter={() => handleMouseEnter(link.name)}
                          onMouseLeave={handleMouseLeave}
                        >
                          <div className="w-56 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 animate-in fade-in slide-in-from-top-2 duration-200">
                            {link.dropdown.map((item) => (
                              <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors ${
                                  pathname === item.href ? 'bg-emerald-50 text-emerald-600 font-medium' : ''
                                }`}
                              >
                                {item.icon && <item.icon className="w-4 h-4" />}
                                {item.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }
                
                return (
                  <Link
                    key={link.name}
                    href={link.href!}
                    className={`px-4 py-2 rounded-lg transition-all font-medium flex items-center gap-2 ${
                      isActive 
                        ? 'text-emerald-600 bg-emerald-50' 
                        : 'text-gray-700 hover:text-emerald-600 hover:bg-emerald-50'
                    }`}
                  >
                    {link.icon && <link.icon className="w-4 h-4" />}
                    {link.name}
                  </Link>
                );
              })}
              {showDonateButton && (
              <Link href={donateUrl}>
                <Button className="ml-4 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 hover:from-yellow-500 hover:via-orange-600 hover:to-red-600 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                  <Heart className="w-4 h-4 mr-2 animate-pulse" />
                  Donate Now
                </Button>
              </Link>
              )}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-md hover:bg-gray-100"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="lg:hidden py-4 border-t border-gray-200 bg-gray-50/50 rounded-b-2xl">
              {navLinks.map((link) => {
                if (link.dropdown) {
                  return (
                    <div key={link.name} className="mb-2">
                      <div className="px-4 py-2 text-gray-500 text-sm font-semibold flex items-center gap-2">
                        {link.icon && <link.icon className="w-4 h-4" />}
                        {link.name}
                      </div>
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className={`flex items-center gap-3 px-8 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-all rounded-lg mx-2 mb-1 ${
                            pathname === item.href ? 'bg-emerald-50 text-emerald-600' : ''
                          }`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {item.icon && <item.icon className="w-4 h-4" />}
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  );
                }
                
                return (
                  <Link
                    key={link.name}
                    href={link.href!}
                    className={`flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-all rounded-lg mx-2 mb-1 ${
                      pathname === link.href ? 'bg-emerald-50 text-emerald-600' : ''
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.icon && <link.icon className="w-4 h-4" />}
                    {link.name}
                  </Link>
                );
              })}
              {showDonateButton && (
              <div className="px-2 mt-4">
                <Link href={donateUrl} onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 hover:from-yellow-500 hover:via-orange-600 hover:to-red-600 shadow-lg text-base py-6">
                    <Heart className="w-5 h-5 mr-2 animate-pulse" />
                    Donate Now
                  </Button>
                </Link>
              </div>
              )}
            </nav>
          )}
        </div>
      </header>
    </div>
  );
};

export default Header;
