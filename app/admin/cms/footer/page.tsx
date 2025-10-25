"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Layout as FooterIcon, Save, RefreshCw, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function FooterCMSPage() {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [content, setContent] = useState({
    about_text: '',
    address: '',
    email: '',
    phone: '',
    facebook_url: '',
    youtube_url: '',
    whatsapp_url: '',
    copyright_text: '',
    developer_name: '',
    developer_company: '',
    developer_website: ''
  });

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/cms?section=footer');
      const data = await response.json();
      
      if (data.success) {
        const contentObj: any = {};
        data.content.forEach((item: any) => {
          contentObj[item.content_key] = item.content_value;
        });
        setContent({ ...content, ...contentObj });
      }
    } catch (error) {
      console.error('Error fetching footer content:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await fetch('/api/cms/bulk', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          section: 'footer',
          content
        })
      });

      if (response.ok) {
        alert('Footer content updated successfully!');
      } else {
        alert('Failed to update footer content');
      }
    } catch (error) {
      console.error('Error saving footer content:', error);
      alert('Error saving footer content');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-6xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <FooterIcon className="w-8 h-8 text-blue-600" />
            Footer Content Management
          </h1>
          <p className="text-gray-600 mt-1">Manage website footer information and links</p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={fetchContent}
            variant="outline"
            disabled={loading}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button
            onClick={() => window.open('/', '_blank')}
            variant="outline"
          >
            <Eye className="w-4 h-4 mr-2" />
            Preview
          </Button>
          <Button
            onClick={handleSave}
            disabled={saving}
            className="bg-gradient-to-r from-blue-600 to-indigo-600"
          >
            <Save className="w-4 h-4 mr-2" />
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      {/* About Section */}
      <Card>
        <CardHeader>
          <CardTitle>About Section</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              About Text
            </label>
            <textarea
              value={content.about_text}
              onChange={(e) => setContent({ ...content, about_text: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600 resize-none"
              rows={4}
              placeholder="Brief description about the institution..."
            />
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle>Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address
            </label>
            <textarea
              value={content.address}
              onChange={(e) => setContent({ ...content, address: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600 resize-none"
              rows={3}
              placeholder="Full address..."
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={content.email}
                onChange={(e) => setContent({ ...content, email: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600"
                placeholder="[email protected]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone
              </label>
              <input
                type="tel"
                value={content.phone}
                onChange={(e) => setContent({ ...content, phone: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600"
                placeholder="+880 1234-567890"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Social Media Links */}
      <Card>
        <CardHeader>
          <CardTitle>Social Media Links</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Facebook URL
            </label>
            <input
              type="url"
              value={content.facebook_url}
              onChange={(e) => setContent({ ...content, facebook_url: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600"
              placeholder="https://facebook.com/jamiadinia"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              YouTube URL
            </label>
            <input
              type="url"
              value={content.youtube_url}
              onChange={(e) => setContent({ ...content, youtube_url: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600"
              placeholder="https://youtube.com/@jamiadinia"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              WhatsApp URL
            </label>
            <input
              type="url"
              value={content.whatsapp_url}
              onChange={(e) => setContent({ ...content, whatsapp_url: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600"
              placeholder="https://wa.link/h3fxkx"
            />
          </div>
        </CardContent>
      </Card>

      {/* Copyright & Developer Info */}
      <Card>
        <CardHeader>
          <CardTitle>Copyright & Developer Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Copyright Text
            </label>
            <input
              type="text"
              value={content.copyright_text}
              onChange={(e) => setContent({ ...content, copyright_text: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600"
              placeholder="© 2024 Jamia Dinia Moulvibazar. All rights reserved."
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Developer Name
              </label>
              <input
                type="text"
                value={content.developer_name}
                onChange={(e) => setContent({ ...content, developer_name: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600"
                placeholder="চৌধুরী মাশকুর সালাম"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Developer Company
              </label>
              <input
                type="text"
                value={content.developer_company}
                onChange={(e) => setContent({ ...content, developer_company: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600"
                placeholder="Profession IT Agency"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Developer Website
            </label>
            <input
              type="text"
              value={content.developer_website}
              onChange={(e) => setContent({ ...content, developer_website: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-600"
              placeholder="www.professionit.com"
            />
          </div>
        </CardContent>
      </Card>

      {/* Save Button at Bottom */}
      <div className="flex justify-end">
        <Button
          onClick={handleSave}
          disabled={saving}
          size="lg"
          className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8"
        >
          <Save className="w-5 h-5 mr-2" />
          {saving ? 'Saving Changes...' : 'Save All Changes'}
        </Button>
      </div>
    </div>
  );
}
