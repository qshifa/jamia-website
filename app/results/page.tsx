"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Search, Download, CheckCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ExamResult {
  id: number;
  student_name: string;
  roll_number: string;
  department: string;
  exam_name: string;
  exam_year: string;
  marks_obtained: number;
  total_marks: number;
  grade: string;
  percentage: number;
  status: string;
  published: number;
  created_at: string;
}

export default function Results() {
  const [rollNo, setRollNo] = useState('');
  const [examYear, setExamYear] = useState('');
  const [result, setResult] = useState<ExamResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);
    setSearched(true);

    try {
      const params = new URLSearchParams();
      if (rollNo) params.append('rollNumber', rollNo);
      if (examYear) params.append('year', examYear);
      
      const response = await fetch(`/api/results/search?${params.toString()}`);
      const data = await response.json();

      if (data.success && data.results && data.results.length > 0) {
        // Get the first result for this roll number
        setResult(data.results[0]);
      } else {
        setError('No result found for the provided roll number.');
      }
    } catch (err) {
      setError('Error searching for result. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col">
      <section className="bg-gradient-to-br from-green-600 to-emerald-600 text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <Award className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Examination Results</h1>
            <p className="text-xl text-green-50 max-w-2xl mx-auto">Check your academic performance and download result sheets</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl text-center">Search Your Result</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Roll Number *</label>
                    <input 
                      type="text" 
                      value={rollNo} 
                      onChange={(e) => setRollNo(e.target.value)} 
                      placeholder="Enter Roll Number" 
                      required 
                      className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-600" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Exam Year (Optional)</label>
                    <input 
                      type="text" 
                      value={examYear} 
                      onChange={(e) => setExamYear(e.target.value)} 
                      placeholder="e.g., 2024" 
                      className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-600" 
                    />
                  </div>
                </div>
                
                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700">
                    <XCircle className="w-5 h-5" />
                    <span>{error}</span>
                  </div>
                )}

                <Button 
                  type="submit" 
                  size="lg" 
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 disabled:opacity-50"
                >
                  {loading ? (
                    <span className="flex items-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Searching...
                    </span>
                  ) : (
                    <>
                      <Search className="w-5 h-5 mr-2" />Search Result
                    </>
                  )}
                </Button>
              </form>

              {/* Display Result */}
              {result && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 border-t pt-6"
                >
                  <div className="flex items-center justify-center mb-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-center text-gray-900 mb-6">Examination Result</h3>
                  
                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">Student Name</p>
                      <p className="text-lg font-semibold text-gray-900">{result.student_name}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">Roll Number</p>
                      <p className="text-lg font-semibold text-gray-900">{result.roll_number}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">Department</p>
                      <p className="text-lg font-semibold text-gray-900">{result.department}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">Exam Name</p>
                      <p className="text-lg font-semibold text-gray-900">{result.exam_name}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">Exam Year</p>
                      <p className="text-lg font-semibold text-gray-900">{result.exam_year}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">Status</p>
                      <p className="text-lg font-semibold text-gray-900 capitalize">{result.status}</p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg p-6 mb-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                      <div>
                        <p className="text-green-100 text-sm">Marks Obtained</p>
                        <p className="text-2xl font-bold">{result.marks_obtained}</p>
                      </div>
                      <div>
                        <p className="text-green-100 text-sm">Total Marks</p>
                        <p className="text-2xl font-bold">{result.total_marks}</p>
                      </div>
                      <div>
                        <p className="text-green-100 text-sm">Percentage</p>
                        <p className="text-2xl font-bold">{result.percentage}%</p>
                      </div>
                      <div>
                        <p className="text-green-100 text-sm">Grade</p>
                        <p className="text-2xl font-bold">{result.grade}</p>
                      </div>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full" onClick={() => window.print()}>
                    <Download className="w-5 h-5 mr-2" />
                    Print Result
                  </Button>
                </motion.div>
              )}

              {searched && !result && !loading && !error && (
                <div className="mt-8 text-center text-gray-500">
                  <XCircle className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                  <p>No results found</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
