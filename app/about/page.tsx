"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, MapPin, Calendar, Users, Building2, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { madrasahInfo } from '@/lib/data';

export default function About() {
  const features = [
    {
      icon: Calendar,
      title: 'Established',
      description: `Since ${madrasahInfo.established}`,
    },
    {
      icon: Building2,
      title: 'Campus',
      description: madrasahInfo.area,
    },
    {
      icon: Users,
      title: 'Free Education',
      description: 'Including food and hostel',
    },
    {
      icon: Award,
      title: 'Quality Education',
      description: 'Experienced faculty members',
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
            <p className="text-xl text-green-50 max-w-2xl mx-auto">
              Learn more about our institution&apos;s history, leadership, and commitment to Islamic education
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-6">
                <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4">
                  Our Story
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  <span className="gradient-text">{madrasahInfo.name}</span>
                </h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                JAMIA DINIA Moulvibazar Madrasah is located at Islambagh Mostafapur on Sreemangal Road in Moulvibazar, Sylhet. This renowned institution was established in {madrasahInfo.established} with a vision to provide comprehensive Islamic education to students from all walks of life.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Under the distinguished leadership of <strong>{madrasahInfo.leader}</strong>, our madrasha has grown into a beacon of Islamic learning and spiritual development.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We are committed to nurturing young minds with both Islamic knowledge and modern education, preparing them to become responsible, compassionate, and productive members of society.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-8 text-white shadow-2xl">
                <div className="flex items-start space-x-4 mb-6">
                  <MapPin className="w-8 h-8 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-xl mb-3">Our Location</h3>
                    <p className="text-green-50 text-sm leading-relaxed">
                      {madrasahInfo.location}
                    </p>
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mt-6">
                  <h4 className="font-semibold text-lg mb-3 flex items-center">
                    <Building2 className="w-5 h-5 mr-2" />
                    Campus Facilities
                  </h4>
                  <p className="text-sm text-green-50 leading-relaxed">
                    {madrasahInfo.area}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="text-center h-full hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Leadership Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 md:p-12"
          >
            <div className="text-center mb-8">
              <span className="inline-block px-4 py-2 bg-white text-green-700 rounded-full text-sm font-semibold mb-4">
                Leadership
              </span>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Under Distinguished Guidance</h2>
            </div>
            <div className="max-w-3xl mx-auto text-center">
              <div className="bg-white rounded-xl p-8 shadow-lg border-t-4 border-green-600">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {madrasahInfo.leader}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Under the spiritual and academic guidance of our esteemed leader, Jamia Dinia continues to excel in providing quality Islamic education and character development to students from across the region.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Quranic Quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-16 bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl p-8 md:p-12"
          >
            <div className="max-w-3xl mx-auto text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <p className="text-lg md:text-xl italic leading-relaxed mb-4 font-arabic">
                &quot;{madrasahInfo.quranVerse.text}&quot;
              </p>
              <p className="text-green-400 font-semibold">— {madrasahInfo.quranVerse.reference}</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
