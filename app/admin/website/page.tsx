"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe, Image as ImageIcon, Save, Upload, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import ImageUpload from '@/components/ImageUpload';

export default function WebsiteSettingsPage() {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    logo: '',
    favicon: '',
    siteName: 'JAMIA DINIA MOULVIBAZAR',
    tagline: 'We Give Education Free To Poor Students',
    email: '[email protected]',
    phone: '+880 1234-567890',
    address: 'Islambagh Mostafapur, Sreemangal Road, Moulvibazar, Sylhet, Bangladesh',
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/settings', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` }
      });
      const data = await response.json();
      if (data.success && data.settings) {
        // Convert array of settings to object
        const settingsObj: any = {};
        data.settings.forEach((item: any) => {
          settingsObj[item.setting_key] = item.setting_value;
        });
        setSettings({ ...settings, ...settingsObj });
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const response = await fetch('/api/settings', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(settings)
      });

      if (response.ok) {
        alert('Settings saved successfully!');
      } else {
        alert('Failed to save settings');
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      alert('Error saving settings');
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
            <Globe className="w-8 h-8 text-purple-600" />
            Website Settings
          </h1>
          <p className="text-gray-600 mt-1">Manage your website logo, branding, and information</p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={fetchSettings}
            variant="outline"
            disabled={loading}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button
            onClick={handleSave}
            disabled={saving}
            className="bg-gradient-to-r from-purple-600 to-pink-600"
          >
            <Save className="w-4 h-4 mr-2" />
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      {/* Logo Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-purple-600" />
            Website Logo & Branding
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Logo Upload */}
            <div>
              <ImageUpload
                currentImage={settings.logo}
                onUploadComplete={(url) => setSettings({ ...settings, logo: url })}
                type="logo"
                label="Website Logo"
                showPreview={true}
              />
              <p className="text-xs text-gray-500 mt-2">
                Recommended: 200x80px, PNG with transparent background
              </p>
            </div>

            {/* Favicon Upload */}
            <div>
              <ImageUpload
                currentImage={settings.favicon}
                onUploadComplete={(url) => setSettings({ ...settings, favicon: url })}
                type="logo"
                label="Favicon (Browser Icon)"
                showPreview={true}
              />
              <p className="text-xs text-gray-500 mt-2">
                Recommended: 32x32px or 64x64px, PNG or ICO format
              </p>
            </div>
          </div>

          {/* Preview */}
          {settings.logo && (
            <div className="bg-gray-50 p-6 rounded-lg border-2 border-dashed border-gray-300">
              <p className="text-sm font-medium text-gray-700 mb-3">Logo Preview:</p>
              <div className="bg-white p-4 rounded-lg inline-block shadow-sm">
                <img 
                  src={settings.logo} 
                  alt="Logo Preview" 
                  className="h-16 object-contain"
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Site Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-purple-600" />
            Site Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Site Name *
              </label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-600"
                placeholder="Jamia Dinia Moulvibazar"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tagline *
              </label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-600"
                placeholder="We Give Education Free To Poor Students"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                value={settings.email}
                onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-600"
                placeholder="[email protected]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone *
              </label>
              <input
                type="tel"
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-600"
                placeholder="+880 1234-567890"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address *
            </label>
            <textarea
              value={settings.address}
              onChange={(e) => setSettings({ ...settings, address: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-600"
              rows={3}
              placeholder="Full address..."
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
          className="bg-gradient-to-r from-purple-600 to-pink-600 px-8"
        >
          <Save className="w-5 h-5 mr-2" />
          {saving ? 'Saving Changes...' : 'Save All Changes'}
        </Button>
      </div>
    </div>
  );
}
