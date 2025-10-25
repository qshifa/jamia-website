"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Award, BookOpen, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const managementTeam = [
  {
    name: 'Shaikhul Hadith Maulana Syed Masood Ahmad',
    position: 'Principal & Spiritual Leader',
    description: 'Khalifa -E- Hazrat Ahmad Shafi ؒ, Leading the institution with wisdom and guidance',
    icon: Award,
  },
  {
    name: 'Maulana Abdul Karim',
    position: 'Vice Principal',
    description: 'Academic supervision and curriculum development',
    icon: BookOpen,
  },
  {
    name: 'Mufti Muhammad Yusuf',
    position: 'Director of Studies',
    description: 'Overseeing educational programs and student performance',
    icon: Users,
  },
  {
    name: 'Hafiz Abdullah Rahman',
    position: 'Hifz Department Head',
    description: 'Managing Quran memorization programs',
    icon: Shield,
  },
];

const committees = [
  'Academic Committee',
  'Examination Committee',
  'Student Welfare Committee',
  'Infrastructure Development Committee',
  'Fundraising Committee',
];

export default function Management() {
  return (
    <div className="flex flex-col">
      <section className="bg-gradient-to-br from-green-600 to-emerald-600 text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <Users className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Management</h1>
            <p className="text-xl text-green-50 max-w-2xl mx-auto">Leadership team dedicated to Islamic education excellence</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6">
            {managementTeam.map((member, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                <Card className="h-full hover:shadow-xl transition-shadow border-t-4 border-green-600">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <member.icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                        <p className="text-green-600 font-semibold mb-2">{member.position}</p>
                        <p className="text-gray-600 text-sm">{member.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mt-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Management Committees</h2>
            <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {committees.map((committee, index) => (
                <div key={index} className="bg-green-50 p-4 rounded-lg text-center border-2 border-green-200">
                  <p className="font-semibold text-gray-900">{committee}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
