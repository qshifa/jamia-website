"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Menu, Layout, Home, FileText, Mail, Info, Layers } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CMSPage() {
  const cmsModules = [
    {
      title: 'Header Content',
      description: 'Manage website header, logo, contact info, and navigation settings',
      icon: Menu,
      href: '/admin/cms/header',
      color: 'emerald',
      gradient: 'from-emerald-500 to-teal-500'
    },
    {
      title: 'Footer Content',
      description: 'Manage footer information, social media links, and developer credits',
      icon: Layout,
      href: '/admin/cms/footer',
      color: 'blue',
      gradient: 'from-blue-500 to-indigo-500'
    },
    {
      title: 'Homepage Content',
      description: 'Edit hero section, Quran verses, and homepage statistics',
      icon: Home,
      href: '/admin/cms/homepage',
      color: 'purple',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'About Page',
      description: 'Manage about us content, mission, vision, and institution details',
      icon: Info,
      href: '/admin/cms/about',
      color: 'orange',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      title: 'Contact Page',
      description: 'Edit contact information, address, and map embed',
      icon: Mail,
      href: '/admin/cms/contact',
      color: 'cyan',
      gradient: 'from-cyan-500 to-blue-500'
    },
    {
      title: 'All Content',
      description: 'View and manage all CMS content across all sections',
      icon: Layers,
      href: '/admin/cms/all',
      color: 'gray',
      gradient: 'from-gray-500 to-slate-500'
    }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Content Management System</h1>
        <p className="text-gray-600 mt-1">
          Manage all website content, text, images, and settings from one place
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-l-4 border-emerald-500">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Editable Sections</p>
            <p className="text-2xl font-bold text-gray-900">6</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-blue-500">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Content Items</p>
            <p className="text-2xl font-bold text-gray-900">35+</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-purple-500">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Dynamic Pages</p>
            <p className="text-2xl font-bold text-gray-900">5</p>
          </CardContent>
        </Card>
      </div>

      {/* CMS Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cmsModules.map((module, index) => (
          <motion.div
            key={module.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Link href={module.href}>
              <Card className="h-full hover:shadow-2xl transition-all duration-300 cursor-pointer group border-2 hover:border-gray-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${module.gradient} flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg`}>
                      <module.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="px-3 py-1 bg-gray-100 rounded-full">
                      <span className="text-xs font-semibold text-gray-600">CMS</span>
                    </div>
                  </div>
                  <CardTitle className="mt-4 text-xl group-hover:text-gray-900 transition-colors">
                    {module.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {module.description}
                  </p>
                  <div className="mt-4 flex items-center text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                    Manage Content
                    <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Info Box */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardContent className="p-6">
          <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-600" />
            What is CMS?
          </h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            The Content Management System allows you to edit all website content without touching code. 
            Change text, images, contact information, and more directly from the admin panel. 
            All changes are reflected immediately on the public website.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
