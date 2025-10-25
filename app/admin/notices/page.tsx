"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, Plus, Edit, Trash2, Pin, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Notice {
  id: number;
  title: string;
  content: string;
  category: string;
  is_pinned: boolean;
  file_url?: string;
  status: 'active' | 'inactive';
  created_at: string;
}

export default function NoticesPage() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingNotice, setEditingNotice] = useState<Notice | null>(null);
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: '',
    isPinned: false,
    fileUrl: '',
    status: 'active' as 'active' | 'inactive'
  });

  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      const response = await fetch('/api/notices?status=all', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` }
      });
      const data = await response.json();
      if (data.success) {
        setNotices(data.notices);
      }
    } catch (error) {
      console.error('Error fetching notices:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const url = editingNotice ? `/api/notices/${editingNotice.id}` : '/api/notices';
      const method = editingNotice ? 'PATCH' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        alert(editingNotice ? 'Notice updated!' : 'Notice created!');
        setShowModal(false);
        resetForm();
        fetchNotices();
      }
    } catch (error) {
      console.error('Error saving notice:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this notice?')) return;
    
    try {
      const response = await fetch(`/api/notices/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` }
      });
      
      if (response.ok) {
        alert('Notice deleted!');
        fetchNotices();
      }
    } catch (error) {
      console.error('Error deleting notice:', error);
    }
  };

  const togglePin = async (id: number, currentPinned: boolean) => {
    try {
      const response = await fetch(`/api/notices/${id}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ isPinned: !currentPinned })
      });
      
      if (response.ok) {
        fetchNotices();
      }
    } catch (error) {
      console.error('Error toggling pin:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      category: '',
      isPinned: false,
      fileUrl: '',
      status: 'active'
    });
    setEditingNotice(null);
  };

  const openEditModal = (notice: Notice) => {
    setEditingNotice(notice);
    setFormData({
      title: notice.title,
      content: notice.content,
      category: notice.category,
      isPinned: notice.is_pinned,
      fileUrl: notice.file_url || '',
      status: notice.status
    });
    setShowModal(true);
  };

  const pinnedNotices = notices.filter(n => n.is_pinned && n.status === 'active');
  const regularNotices = notices.filter(n => !n.is_pinned && n.status === 'active');

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Notices & Announcements</h1>
          <p className="text-gray-600 mt-1">Manage important notices and announcements</p>
        </div>
        <Button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="bg-gradient-to-r from-orange-600 to-red-600"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Notice
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-l-4 border-orange-500">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Total Notices</p>
            <p className="text-2xl font-bold text-gray-900">{notices.length}</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-red-500">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Pinned</p>
            <p className="text-2xl font-bold text-gray-900">{pinnedNotices.length}</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-green-500">
          <CardContent className="p-4">
            <p className="text-sm text-gray-600">Active</p>
            <p className="text-2xl font-bold text-gray-900">{notices.filter(n => n.status === 'active').length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Pinned Notices */}
      {pinnedNotices.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <Pin className="w-5 h-5 mr-2 text-orange-500" />
            Pinned Notices
          </h2>
          <div className="grid gap-4">
            {pinnedNotices.map((notice) => (
              <motion.div
                key={notice.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <Card className="bg-amber-50 border-l-4 border-amber-500 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Pin className="w-5 h-5 text-amber-600" />
                          <h3 className="text-xl font-semibold text-gray-900">{notice.title}</h3>
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                            {notice.category}
                          </span>
                        </div>
                        <p className="text-gray-700 mb-2">{notice.content}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(notice.created_at).toLocaleDateString()}
                        </p>
                        {notice.file_url && (
                          <a href={notice.file_url} className="text-sm text-blue-600 hover:underline flex items-center mt-2">
                            <Download className="w-4 h-4 mr-1" />
                            Download Attachment
                          </a>
                        )}
                      </div>
                      <div className="flex gap-2 ml-4">
                        <button
                          onClick={() => togglePin(notice.id, notice.is_pinned)}
                          className="p-2 text-amber-600 hover:bg-amber-100 rounded"
                          title="Unpin"
                        >
                          <Pin className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => openEditModal(notice)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(notice.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Regular Notices */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">All Notices</h2>
        <div className="grid gap-4">
          {regularNotices.map((notice) => (
            <motion.div
              key={notice.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">{notice.title}</h3>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                          {notice.category}
                        </span>
                      </div>
                      <p className="text-gray-700 mb-2">{notice.content}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(notice.created_at).toLocaleDateString()}
                      </p>
                      {notice.file_url && (
                        <a href={notice.file_url} className="text-sm text-blue-600 hover:underline flex items-center mt-2">
                          <Download className="w-4 h-4 mr-1" />
                          Download Attachment
                        </a>
                      )}
                    </div>
                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => togglePin(notice.id, notice.is_pinned)}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                        title="Pin this notice"
                      >
                        <Pin className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => openEditModal(notice)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(notice.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>{editingNotice ? 'Edit Notice' : 'Create New Notice'}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-600"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-600"
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Important">Important</option>
                    <option value="Academic">Academic</option>
                    <option value="Admission">Admission</option>
                    <option value="Event">Event</option>
                    <option value="Facility">Facility</option>
                    <option value="Exam">Exam</option>
                    <option value="General">General</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Content *</label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-600 resize-none"
                    rows={6}
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">File URL (Optional)</label>
                  <input
                    type="text"
                    value={formData.fileUrl}
                    onChange={(e) => setFormData({...formData, fileUrl: e.target.value})}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-600"
                    placeholder="/uploads/notice.pdf"
                  />
                </div>
                
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="pinned"
                    checked={formData.isPinned}
                    onChange={(e) => setFormData({...formData, isPinned: e.target.checked})}
                    className="w-4 h-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                  />
                  <label htmlFor="pinned" className="text-sm font-medium text-gray-700">
                    Pin this notice
                  </label>
                </div>
                
                <div className="flex gap-2 pt-4">
                  <Button type="submit" className="bg-gradient-to-r from-orange-600 to-red-600">
                    {editingNotice ? 'Update Notice' : 'Create Notice'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowModal(false);
                      resetForm();
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
