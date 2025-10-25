"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Home, Save, RefreshCw, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function HomepageCMSPage() {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [content, setContent] = useState({
    hero_title: '',
    hero_subtitle: '',
    hero_description: '',
    quran_verse: '',
    quran_reference: '',
    students_count: '',
    teachers_count: '',
    years_count: ''
  });

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/cms?section=homepage');
      const data = await response.json();
      
      if (data.success) {
        const contentObj: any = {};
        data.content.forEach((item: any) => {
          contentObj[item.content_key] = item.content_value;
        });
        setContent({ ...content, ...contentObj });
      }
    } catch (error) {
      console.error('Error fetching homepage content:', error);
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
          section: 'homepage',
          content
        })
      });

      if (response.ok) {
        alert('Homepage content updated successfully!');
      } else {
        alert('Failed to update homepage content');
      }
    } catch (error) {
      console.error('Error saving homepage content:', error);
      alert('Error saving homepage content');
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
            <Home className="w-8 h-8 text-purple-600" />
            Homepage Content Management
          </h1>
          <p className="text-gray-600 mt-1">Manage homepage hero section and statistics</p>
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
            className="bg-gradient-to-r from-purple-600 to-pink-600"
          >
            <Save className="w-4 h-4 mr-2" />
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      {/* Hero Section */}
      <Card>
        <CardHeader>
          <CardTitle>Hero Section</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Main Title *
            </label>
            <input
              type="text"
              value={content.hero_title}
              onChange={(e) => setContent({ ...content, hero_title: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-600"
              placeholder="JAMIA DINIA MOULVIBAZAR"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subtitle *
            </label>
            <input
              type="text"
              value={content.hero_subtitle}
              onChange={(e) => setContent({ ...content, hero_subtitle: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-600"
              placeholder="We Give Education Free To Poor Students"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={content.hero_description}
              onChange={(e) => setContent({ ...content, hero_description: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-600 resize-none"
              rows={3}
              placeholder="Empowering students with Islamic knowledge..."
            />
          </div>
        </CardContent>
      </Card>

      {/* Quran Verse Section */}
      <Card>
        <CardHeader>
          <CardTitle>Quran Verse</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Verse Text
            </label>
            <textarea
              value={content.quran_verse}
              onChange={(e) => setContent({ ...content, quran_verse: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-600 resize-none"
              rows={4}
              placeholder="The likeness of those who spend in the way of Allah..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reference
            </label>
            <input
              type="text"
              value={content.quran_reference}
              onChange={(e) => setContent({ ...content, quran_reference: e.target.value })}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-600"
              placeholder="Surah Baqarah: Verse 261"
            />
          </div>
        </CardContent>
      </Card>

      {/* Statistics Section */}
      <Card>
        <CardHeader>
          <CardTitle>Statistics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Students Count
              </label>
              <input
                type="text"
                value={content.students_count}
                onChange={(e) => setContent({ ...content, students_count: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-600"
                placeholder="1000+"
              />
              <p className="text-xs text-gray-500 mt-1">e.g., "1000+" or "1,200"</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Teachers Count
              </label>
              <input
                type="text"
                value={content.teachers_count}
                onChange={(e) => setContent({ ...content, teachers_count: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-600"
                placeholder="50+"
              />
              <p className="text-xs text-gray-500 mt-1">e.g., "50+" or "65"</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Years of Service
              </label>
              <input
                type="text"
                value={content.years_count}
                onChange={(e) => setContent({ ...content, years_count: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-600"
                placeholder="34+"
              />
              <p className="text-xs text-gray-500 mt-1">e.g., "34+" or "Since 1990"</p>
            </div>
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
