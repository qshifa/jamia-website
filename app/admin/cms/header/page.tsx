"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu as HeaderIcon, Save, RefreshCw, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import ImageUpload from '@/components/ImageUpload';

export default function HeaderCMSPage() {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [content, setContent] = useState({
    site_name: '',
    tagline: '',
    logo_url: '',
    email: '',
    phone: '',
    whatsapp_url: '',
    show_top_bar: 'true',
    show_donate_button: 'true',
    donate_url: '/donate'
  });

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/cms?section=header');
      const data = await response.json();
      
      if (data.success) {
        const contentObj: any = {};
        data.content.forEach((item: any) => {
          contentObj[item.content_key] = item.content_value;
        });
        setContent({ ...content, ...contentObj });
      }
    } catch (error) {
      console.error('Error fetching header content:', error);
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
          section: 'header',
          content
        })
      });

      if (response.ok) {
        alert('Header content updated successfully!');
      } else {
        alert('Failed to update header content');
      }
    } catch (error) {
      console.error('Error saving header content:', error);
      alert('Error saving header content');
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
            <HeaderIcon className="w-8 h-8 text-emerald-600" />
            Header Content Management
          </h1>
          <p className="text-gray-600 mt-1">Manage website header, logo, and navigation</p>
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
            className="bg-gradient-to-r from-emerald-600 to-teal-600"
          >
            <Save className="w-4 h-4 mr-2" />
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      {/* Logo Section */}
      <Card>
        <CardHeader>
          <CardTitle>Logo & Branding</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Logo Upload */}
            <div>
              <ImageUpload
                currentImage={content.logo_url}
                onUploadComplete={(url) => setContent({ ...content, logo_url: url })}
                type="logo"
                label="Header Logo"
                showPreview={true}
              />
              <p className="text-xs text-gray-500 mt-2">
                Recommended: 200x80px, PNG with transparent background
              </p>
            </div>

            {/* Preview */}
            {content.logo_url && (
              <div className="bg-gray-50 p-6 rounded-lg border-2 border-dashed border-gray-300">
                <p className="text-sm font-medium text-gray-700 mb-3">Preview:</p>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <img 
                    src={content.logo_url} 
                    alt="Logo Preview" 
                    className="h-12 object-contain"
                  />
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Site Information */}
      <Card>
        <CardHeader>
          <CardTitle>Site Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Site Name *
              </label>
              <input
                type="text"
                value={content.site_name}
                onChange={(e) => setContent({ ...content, site_name: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-600"
                placeholder="JAMIA DINIA MOULVIBAZAR"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tagline *
              </label>
              <input
                type="text"
                value={content.tagline}
                onChange={(e) => setContent({ ...content, tagline: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-600"
                placeholder="We Give Education Free To Poor Students"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle>Top Bar Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                value={content.email}
                onChange={(e) => setContent({ ...content, email: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-600"
                placeholder="[email protected]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone *
              </label>
              <input
                type="tel"
                value={content.phone}
                onChange={(e) => setContent({ ...content, phone: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-600"
                placeholder="+880 1234-567890"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              WhatsApp Link
            </label>
            <input
              type="url"
              value={content.whatsapp_url}
              onChange={(e) => setContent({ ...content, whatsapp_url: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-600"
              placeholder="https://wa.link/h3fxkx"
            />
          </div>
        </CardContent>
      </Card>

      {/* Header Options */}
      <Card>
        <CardHeader>
          <CardTitle>Header Options</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Show Top Bar</p>
                <p className="text-sm text-gray-600">Display contact info bar above header</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={content.show_top_bar === 'true'}
                  onChange={(e) => setContent({ ...content, show_top_bar: e.target.checked ? 'true' : 'false' })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Show Donate Button</p>
                <p className="text-sm text-gray-600">Display donate button in header</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={content.show_donate_button === 'true'}
                  onChange={(e) => setContent({ ...content, show_donate_button: e.target.checked ? 'true' : 'false' })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Donate Button URL
            </label>
            <input
              type="text"
              value={content.donate_url}
              onChange={(e) => setContent({ ...content, donate_url: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-600"
              placeholder="/donate"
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
          className="bg-gradient-to-r from-emerald-600 to-teal-600 px-8"
        >
          <Save className="w-5 h-5 mr-2" />
          {saving ? 'Saving Changes...' : 'Save All Changes'}
        </Button>
      </div>
    </div>
  );
}
