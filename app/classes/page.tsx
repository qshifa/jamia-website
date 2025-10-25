"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Library, Mic, Languages, BookText, Clock, Users, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { departments } from '@/lib/data';

const iconMap: Record<string, any> = {
  'book-open': BookOpen,
  'graduation-cap': GraduationCap,
  'library': Library,
  'mic': Mic,
  'languages': Languages,
  'book-text': BookText,
};

const additionalInfo = [
  {
    dept: 'Quran Memorization Department',
    duration: '3 years',
    eligibility: 'All ages',
    facilities: 'Residential arrangement, experienced Hafizul Quran',
  },
  {
    dept: 'Primary Department',
    duration: 'Upto 5th standard',
    eligibility: 'Primary age students',
    facilities: 'Modern syllabus, experienced teachers',
  },
  {
    dept: 'General Department (Hadith)',
    duration: 'Class 5th to M.A',
    eligibility: 'Post-primary students',
    facilities: 'Befaqul Madarisil Arabia Bangladesh syllabus',
  },
  {
    dept: 'Qira\'at Learning (Tone of Quran)',
    duration: '3 years',
    eligibility: 'All levels',
    facilities: 'Noorani Syllabus, experienced faculty',
  },
  {
    dept: 'Arabic Language Learning',
    duration: '1 year',
    eligibility: 'Jamaat 7th Class',
    facilities: 'Madani and Befaq Syllabus',
  },
  {
    dept: 'Arabic Grammar Learning',
    duration: 'Ramadan month',
    eligibility: 'All interested students',
    facilities: 'Nahu-Saraf, simple teaching methods',
  },
];

export default function Classes() {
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Classes & Departments</h1>
            <p className="text-xl text-green-50 max-w-2xl mx-auto">
              Comprehensive Islamic education programs for students of all levels
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              At Jamia Dinia Moulvibazar, we offer a wide range of Islamic education programs designed to nurture both spiritual and academic growth. Our experienced faculty members are dedicated to providing quality education in a supportive environment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {departments.map((dept, index) => {
              const Icon = iconMap[dept.icon] || BookOpen;
              const info = additionalInfo.find(i => i.dept === dept.title);
              
              return (
                <motion.div
                  key={dept.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-2xl transition-all duration-300 border-t-4 border-green-600 group">
                    <CardHeader>
                      <div className="flex items-start space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-2xl text-gray-900 mb-2">{dept.title}</CardTitle>
                          <CardDescription className="text-gray-600 leading-relaxed">
                            {dept.description}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {info && (
                        <div className="space-y-3 mt-4">
                          <div className="flex items-center space-x-3 text-sm">
                            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Clock className="w-4 h-4 text-green-600" />
                            </div>
                            <div>
                              <p className="text-gray-500 text-xs">Duration</p>
                              <p className="font-semibold text-gray-900">{info.duration}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3 text-sm">
                            <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Users className="w-4 h-4 text-emerald-600" />
                            </div>
                            <div>
                              <p className="text-gray-500 text-xs">Eligibility</p>
                              <p className="font-semibold text-gray-900">{info.eligibility}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3 text-sm">
                            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Award className="w-4 h-4 text-green-600" />
                            </div>
                            <div>
                              <p className="text-gray-500 text-xs">Facilities</p>
                              <p className="font-semibold text-gray-900">{info.facilities}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Why Choose <span className="gradient-text">Our Programs</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Experience quality Islamic education with comprehensive support
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="bg-white rounded-xl p-6 shadow-lg text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">Expert Faculty</h3>
                <p className="text-gray-600">
                  Learn from experienced and qualified teachers trained in traditional Islamic education
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">Comprehensive Curriculum</h3>
                <p className="text-gray-600">
                  Follow well-structured syllabi approved by Befaqul Madarisil Arabia Bangladesh
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-2">Free Education</h3>
                <p className="text-gray-600">
                  Complete free education including boarding, food, and all educational materials
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Enroll Your Child Today
            </h2>
            <p className="text-xl text-green-50 mb-8 max-w-2xl mx-auto">
              Give your child the gift of quality Islamic education in a nurturing environment
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact">
                <Button size="lg" className="bg-white text-green-600 hover:bg-green-50 text-lg px-8">
                  Apply for Admission
                </Button>
              </a>
              <a href="/about">
                <Button size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-600 text-lg px-8">
                  Learn More
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
