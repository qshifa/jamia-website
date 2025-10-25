"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export default function TestCRUDPage() {
  const [results, setResults] = useState<any[]>([]);
  const [testing, setTesting] = useState(false);

  const addResult = (name: string, success: boolean, details: any) => {
    setResults(prev => [...prev, { name, success, details, timestamp: new Date().toISOString() }]);
  };

  const runTests = async () => {
    setResults([]);
    setTesting(true);

    try {
      // Test 1: Check token
      const token = localStorage.getItem('adminToken');
      addResult('Check Token', !!token, { exists: !!token, token: token?.substring(0, 20) + '...' });

      if (!token) {
        addResult('ERROR', false, { message: 'No admin token found. Please login first.' });
        setTesting(false);
        return;
      }

      // Test 2: Fetch News (GET)
      try {
        const newsRes = await fetch('/api/news?status=all', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const newsData = await newsRes.json();
        addResult('GET /api/news', newsRes.ok, {
          status: newsRes.status,
          success: newsData.success,
          count: newsData.news?.length || 0,
          error: newsData.error
        });
      } catch (err: any) {
        addResult('GET /api/news', false, { error: err.message });
      }

      // Test 3: Create News (POST)
      try {
        const createRes = await fetch('/api/news', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            title: 'Test Post ' + Date.now(),
            excerpt: 'This is a test post created by diagnostic tool',
            content: 'Full content of the test post',
            category: 'Test',
            status: 'draft'
          })
        });
        const createData = await createRes.json();
        addResult('POST /api/news', createRes.ok, {
          status: createRes.status,
          success: createData.success,
          postId: createData.postId,
          message: createData.message,
          error: createData.error
        });

        // Test 4: Update News (PATCH) - if create succeeded
        if (createRes.ok && createData.postId) {
          try {
            const updateRes = await fetch(`/api/news/${createData.postId}`, {
              method: 'PATCH',
              headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                title: 'Updated Test Post ' + Date.now(),
                status: 'published'
              })
            });
            const updateData = await updateRes.json();
            addResult('PATCH /api/news/[id]', updateRes.ok, {
              status: updateRes.status,
              success: updateData.success,
              message: updateData.message,
              error: updateData.error
            });

            // Test 5: Delete News (DELETE)
            try {
              const deleteRes = await fetch(`/api/news/${createData.postId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
              });
              const deleteData = await deleteRes.json();
              addResult('DELETE /api/news/[id]', deleteRes.ok, {
                status: deleteRes.status,
                success: deleteData.success,
                message: deleteData.message,
                error: deleteData.error
              });
            } catch (err: any) {
              addResult('DELETE /api/news/[id]', false, { error: err.message });
            }
          } catch (err: any) {
            addResult('PATCH /api/news/[id]', false, { error: err.message });
          }
        }
      } catch (err: any) {
        addResult('POST /api/news', false, { error: err.message });
      }

      // Test 6: Test Notices API
      try {
        const noticesRes = await fetch('/api/notices', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const noticesData = await noticesRes.json();
        addResult('GET /api/notices', noticesRes.ok, {
          status: noticesRes.status,
          success: noticesData.success,
          count: noticesData.notices?.length || 0
        });
      } catch (err: any) {
        addResult('GET /api/notices', false, { error: err.message });
      }

      // Test 7: Test Gallery API
      try {
        const galleryRes = await fetch('/api/gallery', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const galleryData = await galleryRes.json();
        addResult('GET /api/gallery', galleryRes.ok, {
          status: galleryRes.status,
          success: galleryData.success,
          count: galleryData.items?.length || 0
        });
      } catch (err: any) {
        addResult('GET /api/gallery', false, { error: err.message });
      }

      // Test 8: Test Database Connection
      try {
        const dbRes = await fetch('/api/admin/dashboard', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const dbData = await dbRes.json();
        addResult('Database Connection', dbRes.ok, {
          status: dbRes.status,
          success: dbData.success,
          hasStats: !!dbData.stats
        });
      } catch (err: any) {
        addResult('Database Connection', false, { error: err.message });
      }

    } catch (error: any) {
      addResult('General Error', false, { error: error.message });
    }

    setTesting(false);
  };

  const passed = results.filter(r => r.success).length;
  const failed = results.filter(r => !r.success).length;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">CRUD API Diagnostic Tool</h1>
        <p className="text-gray-600 mt-1">Test all admin CRUD operations</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Run Tests</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Button
              onClick={runTests}
              disabled={testing}
              className="bg-gradient-to-r from-blue-600 to-purple-600"
            >
              {testing ? 'Running Tests...' : 'Run All Tests'}
            </Button>
            {results.length > 0 && (
              <div className="flex items-center gap-4">
                <span className="text-green-600 flex items-center gap-1">
                  <CheckCircle className="w-5 h-5" />
                  {passed} Passed
                </span>
                <span className="text-red-600 flex items-center gap-1">
                  <XCircle className="w-5 h-5" />
                  {failed} Failed
                </span>
              </div>
            )}
          </div>

          {results.length === 0 && !testing && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-blue-800 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                Click &quot;Run All Tests&quot; to diagnose CRUD operations
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results */}
      {results.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Test Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {results.map((result, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${
                    result.success
                      ? 'bg-green-50 border-green-200'
                      : 'bg-red-50 border-red-200'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      {result.success ? (
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600 mt-0.5" />
                      )}
                      <div>
                        <h3 className={`font-semibold ${
                          result.success ? 'text-green-900' : 'text-red-900'
                        }`}>
                          {result.name}
                        </h3>
                        <pre className={`mt-2 text-sm ${
                          result.success ? 'text-green-700' : 'text-red-700'
                        } overflow-auto`}>
                          {JSON.stringify(result.details, null, 2)}
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Manual Test Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>Manual Testing</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Current Token:</h3>
            <code className="block p-3 bg-gray-100 rounded text-xs overflow-auto">
              {localStorage.getItem('adminToken') || 'No token found - Please login'}
            </code>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Test in Browser Console:</h3>
            <code className="block p-3 bg-gray-100 rounded text-xs overflow-auto whitespace-pre">
              {`// Create a news post
fetch('/api/news', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer ' + localStorage.getItem('adminToken'),
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    title: 'Manual Test Post',
    excerpt: 'Test excerpt',
    content: 'Test content',
    category: 'Test',
    status: 'draft'
  })
}).then(r => r.json()).then(console.log);`}
            </code>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
