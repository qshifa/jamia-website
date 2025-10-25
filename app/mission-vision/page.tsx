"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Heart, Users, BookOpen, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { madrasahInfo } from '@/lib/data';

export default function MissionVision() {
  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'Nurturing compassionate and caring individuals',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building harmonious and just communities',
    },
    {
      icon: BookOpen,
      title: 'Knowledge',
      description: 'Empowering through Islamic and modern education',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Pursuing quality in all aspects of education',
    },
  ];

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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Mission & Vision</h1>
            <p className="text-xl text-green-50 max-w-2xl mx-auto">
              Our commitment to transforming lives through quality Islamic education
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-8 md:p-12 text-white shadow-2xl">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-6">
                  <Target className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
                <p className="text-green-50 leading-relaxed text-lg">
                  {madrasahInfo.mission}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-green-600">
                  <h3 className="font-bold text-xl text-gray-900 mb-2 flex items-center">
                    <BookOpen className="w-6 h-6 text-green-600 mr-3" />
                    Quality Education
                  </h3>
                  <p className="text-gray-600">
                    Providing comprehensive Islamic knowledge combined with modern educational approaches
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-emerald-600">
                  <h3 className="font-bold text-xl text-gray-900 mb-2 flex items-center">
                    <Users className="w-6 h-6 text-emerald-600 mr-3" />
                    Holistic Development
                  </h3>
                  <p className="text-gray-600">
                    Empowering students with ethical values and life skills for positive community impact
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-green-600">
                  <h3 className="font-bold text-xl text-gray-900 mb-2 flex items-center">
                    <Heart className="w-6 h-6 text-green-600 mr-3" />
                    Service to Underprivileged
                  </h3>
                  <p className="text-gray-600">
                    Creating opportunities for youth from all backgrounds to access quality education
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Vision Section */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="order-2 md:order-1"
            >
              <div className="space-y-6">
                <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-emerald-600">
                  <h3 className="font-bold text-xl text-gray-900 mb-2">Nurturing Environment</h3>
                  <p className="text-gray-600">
                    Creating spaces where students thrive academically, spiritually, and socially
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-green-600">
                  <h3 className="font-bold text-xl text-gray-900 mb-2">Beacon of Hope</h3>
                  <p className="text-gray-600">
                    Transforming lives of marginalized communities through education and opportunity
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-lg border-l-4 border-emerald-600">
                  <h3 className="font-bold text-xl text-gray-900 mb-2">Free Access</h3>
                  <p className="text-gray-600">
                    Committed to providing free education, food, and hostel facilities to all students
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="order-1 md:order-2"
            >
              <div className="bg-gradient-to-br from-emerald-600 to-green-600 rounded-2xl p-8 md:p-12 text-white shadow-2xl">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-6">
                  <Eye className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Vision</h2>
                <p className="text-green-50 leading-relaxed text-lg">
                  {madrasahInfo.vision}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Core Values */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-16"
          >
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4">
                Our Foundation
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Core <span className="gradient-text">Values</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                The principles that guide everything we do at Jamia Dinia
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="text-center h-full hover:shadow-xl transition-all hover:-translate-y-1">
                    <CardContent className="pt-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <value.icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-bold text-lg text-gray-900 mb-2">{value.title}</h3>
                      <p className="text-sm text-gray-600">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-16 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 md:p-12 text-white text-center"
          >
            <h2 className="text-3xl font-bold mb-4">Join Our Mission</h2>
            <p className="text-xl text-green-50 mb-6 max-w-2xl mx-auto">
              Help us create a brighter future for underprivileged students through quality Islamic education
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/donate"
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-green-600 rounded-lg font-semibold hover:bg-green-50 transition"
              >
                <Heart className="w-5 h-5 mr-2" />
                Support Our Cause
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-green-600 transition"
              >
                Get Involved
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
