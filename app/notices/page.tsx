"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, Calendar, Download, Pin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Notice {
  id: number;
  title: string;
  content: string;
  category: string;
  is_pinned: number;
  file_url: string;
  created_at: string;
  status: string;
}

const categoryColors: Record<string, string> = {
  'Important': 'bg-red-100 text-red-700 border-red-300',
  'Academic': 'bg-blue-100 text-blue-700 border-blue-300',
  'Admission': 'bg-green-100 text-green-700 border-green-300',
  'Event': 'bg-purple-100 text-purple-700 border-purple-300',
  'Facility': 'bg-orange-100 text-orange-700 border-orange-300',
  'Workshop': 'bg-cyan-100 text-cyan-700 border-cyan-300',
  'Health': 'bg-pink-100 text-pink-700 border-pink-300',
};

export default function Notices() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const response = await fetch('/api/notices');
      const data = await response.json();
      if (data.success) {
        setNotices(data.notices);
      }
    } catch (error) {
      console.error('Error fetching notices:', error);
    } finally {
      setLoading(false);
    }
  };

  const pinnedNotices = notices.filter(n => n.is_pinned === 1);
  const regularNotices = notices.filter(n => n.is_pinned === 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (notices.length === 0) {
    return (
      <div className="flex flex-col">
        <section className="bg-gradient-to-br from-green-600 to-emerald-600 text-white py-20">
          <div className="container mx-auto px-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center">
              <Bell className="w-16 h-16 mx-auto mb-6" />
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Notices</h1>
              <p className="text-xl text-green-50 max-w-2xl mx-auto">Important announcements and updates for students, parents, and staff</p>
            </motion.div>
          </div>
        </section>
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No Notices Available</h2>
            <p className="text-gray-600">Check back soon for important announcements.</p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-green-600 to-emerald-600 text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Bell className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Notices</h1>
            <p className="text-xl text-green-50 max-w-2xl mx-auto">
              Important announcements and updates for students, parents, and staff
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pinned Notices */}
      {pinnedNotices.length > 0 && (
        <section className="py-12 bg-amber-50">
          <div className="container mx-auto px-4">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <Pin className="w-6 h-6 mr-2 text-amber-600" />
                Pinned Notices
              </h2>
            </div>

            <div className="space-y-4">
              {pinnedNotices.map((notice, index) => (
                <motion.div
                  key={notice.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="border-l-4 border-amber-500 shadow-lg hover:shadow-xl transition-shadow">
                    <CardHeader>
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Pin className="w-4 h-4 text-amber-600" />
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${categoryColors[notice.category]}`}>
                              {notice.category}
                            </span>
                          </div>
                          <CardTitle className="text-xl text-gray-900">{notice.title}</CardTitle>
                          <div className="flex items-center text-sm text-gray-500 mt-2">
                            <Calendar className="w-4 h-4 mr-1" />
                            {new Date(notice.created_at).toLocaleDateString('en-US', { 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 leading-relaxed">{notice.content}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Regular Notices */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">All Notices</h2>
          </div>

          <div className="grid gap-6">
            {regularNotices.map((notice, index) => (
              <motion.div
                key={notice.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Card className="hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="mb-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${categoryColors[notice.category]}`}>
                            {notice.category}
                          </span>
                        </div>
                        <CardTitle className="text-xl text-gray-900">{notice.title}</CardTitle>
                        <div className="flex items-center text-sm text-gray-500 mt-2">
                          <Calendar className="w-4 h-4 mr-1" />
                          {new Date(notice.created_at).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 leading-relaxed">{notice.content}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Notification Signup */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Bell className="w-12 h-12 mx-auto mb-4" />
            <h2 className="text-3xl font-bold mb-4">
              Get Notice Notifications
            </h2>
            <p className="text-xl text-green-50 mb-8 max-w-2xl mx-auto">
              Subscribe to receive instant notifications about important notices and announcements
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-6 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white w-full"
              />
              <Button size="lg" className="bg-white text-green-600 hover:bg-green-50 whitespace-nowrap">
                Subscribe
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
