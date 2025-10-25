"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Clock, Phone, Mail } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const staff = [
  { name: 'Office Manager', department: 'Administration', contact: 'office@jamiadinia.com' },
  { name: 'Accounts Officer', department: 'Finance', contact: 'accounts@jamiadinia.com' },
  { name: 'Admission Officer', department: 'Admissions', contact: 'admission@jamiadinia.com' },
  { name: 'Hostel Warden', department: 'Student Services', contact: 'hostel@jamiadinia.com' },
];

export default function Administrative() {
  return (
    <div className="flex flex-col">
      <section className="bg-gradient-to-br from-green-600 to-emerald-600 text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <Briefcase className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Administrative Staff</h1>
            <p className="text-xl text-green-50 max-w-2xl mx-auto">Supporting education with dedicated service</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-6">
            {staff.map((person, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                <Card className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{person.name}</h3>
                    <p className="text-green-600 font-semibold mb-3">{person.department}</p>
                    <div className="flex items-center text-sm text-gray-600">
                      <Mail className="w-4 h-4 mr-2" />
                      {person.contact}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mt-12">
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-8 text-center">
                <Clock className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Office Hours</h3>
                <p className="text-gray-700 mb-2">Saturday - Thursday: 9:00 AM - 5:00 PM</p>
                <p className="text-gray-700">Friday: Closed</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
