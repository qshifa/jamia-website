"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Library, Mic, Languages, BookText, Heart, Users, Award, MapPin, ArrowRight, Sparkles, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { madrasahInfo, departments } from '@/lib/data';
import { IslamicStar, IslamicDome, CrescentStar, IslamicDivider, CalligraphyFrame } from '@/components/IslamicDecoration';

const iconMap: Record<string, any> = {
  'book-open': BookOpen,
  'graduation-cap': GraduationCap,
  'library': Library,
  'mic': Mic,
  'languages': Languages,
  'book-text': BookText,
};

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section - Modern Islamic Design */}
      <section className="relative bg-gradient-to-br from-[#006B3F] via-[#008B8B] to-[#00A86B] text-white py-32 overflow-hidden">
        {/* Animated Islamic Patterns */}
        <div className="absolute inset-0 islamic-pattern opacity-30"></div>
        <div className="absolute inset-0 islamic-tiles opacity-20"></div>
        
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 text-[var(--islamic-gold)] opacity-20 animate-pulse">
          <IslamicDome className="w-32 h-32" />
        </div>
        <div className="absolute bottom-10 right-10 text-[var(--islamic-gold)] opacity-20 animate-pulse" style={{ animationDelay: '1s' }}>
          <CrescentStar size={100} />
        </div>
        
        {/* Floating geometric shapes */}
        <div className="absolute top-1/4 right-1/4 text-[var(--islamic-gold)] opacity-10 float-animation">
          <IslamicStar size={60} />
        </div>
        <div className="absolute bottom-1/4 left-1/4 text-[var(--islamic-gold)] opacity-10 float-animation" style={{ animationDelay: '0.5s' }}>
          <IslamicStar size={80} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Established Badge with Islamic styling */}
              <div className="inline-flex items-center gap-2 mb-6 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-[var(--islamic-gold)]/30 shadow-lg">
                <Star className="w-4 h-4 text-[var(--islamic-gold)] fill-current" />
                <span className="text-sm font-semibold text-[var(--islamic-gold)]">Established in {madrasahInfo.established}</span>
                <Star className="w-4 h-4 text-[var(--islamic-gold)] fill-current" />
              </div>

              {/* Main Title with Golden Gradient */}
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                <span className="inline-block bg-gradient-to-r from-white via-[var(--islamic-gold-light)] to-white bg-clip-text text-transparent drop-shadow-2xl font-['Amiri']">
                  {madrasahInfo.name}
                </span>
              </h1>

              {/* Tagline */}
              <p className="text-2xl md:text-3xl mb-6 text-[var(--islamic-cream)] font-light tracking-wide">
                {madrasahInfo.tagline}
              </p>

              {/* Description */}
              <p className="text-lg md:text-xl mb-8 text-white/90 max-w-2xl mx-auto leading-relaxed">
                Empowering students with Islamic knowledge, ethical values, and modern education since {madrasahInfo.established}.
              </p>

              {/* Quran Verse Card - Beautiful Islamic Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="islamic-card rounded-2xl p-8 mb-10 shadow-2xl relative overflow-hidden"
              >
                <div className="absolute inset-0 golden-shimmer"></div>
                <div className="absolute top-4 left-4 text-[var(--islamic-gold)] opacity-30">
                  <IslamicStar size={40} />
                </div>
                <div className="absolute bottom-4 right-4 text-[var(--islamic-gold)] opacity-30">
                  <IslamicStar size={40} />
                </div>
                
                <div className="relative z-10">
                  <div className="flex justify-center mb-4">
                    <CrescentStar size={40} className="text-[var(--islamic-gold)]" />
                  </div>
                  <p className="text-base md:text-lg italic leading-relaxed mb-3 text-[var(--islamic-navy)] font-['Amiri']">
                    &quot;{madrasahInfo.quranVerse.text}&quot;
                  </p>
                  <p className="text-sm font-semibold text-[var(--islamic-green)]">
                    — {madrasahInfo.quranVerse.reference}
                  </p>
                </div>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Link href="/admission">
                  <Button size="lg" className="bg-gradient-to-r from-[var(--islamic-gold)] to-[var(--islamic-gold-light)] hover:from-[var(--islamic-gold-dark)] hover:to-[var(--islamic-gold)] text-[var(--islamic-navy)] font-bold px-8 py-6 text-lg shadow-2xl hover:shadow-[0_0_40px_rgba(212,175,55,0.5)] transition-all duration-300 hover:scale-105">
                    <GraduationCap className="w-5 h-5 mr-2" />
                    Apply for Admission
                  </Button>
                </Link>
                <Link href="/about">
                  <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white hover:bg-white/20 px-8 py-6 text-lg shadow-xl transition-all duration-300 hover:scale-105">
                    <BookOpen className="w-5 h-5 mr-2" />
                    Learn More
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Decorative wave at bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 100" className="w-full">
            <path fill="rgba(255, 255, 255, 0.1)" d="M0,32L48,37.3C96,43,192,53,288,58.7C384,64,480,64,576,58.7C672,53,768,43,864,42.7C960,43,1056,53,1152,58.7C1248,64,1344,64,1392,64L1440,64L1440,100L1392,100C1344,100,1248,100,1152,100C1056,100,960,100,864,100C768,100,672,100,576,100C480,100,384,100,288,100C192,100,96,100,48,100L0,100Z"></path>
          </svg>
        </div>
      </section>

      {/* Stats Section with Islamic Design */}
      <section className="py-16 bg-gradient-to-b from-white via-[var(--islamic-cream)] to-white relative overflow-hidden">
        <div className="absolute inset-0 islamic-arabesque opacity-40"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { number: madrasahInfo.stats.students, label: "Students", icon: Users, color: "from-[var(--islamic-green)] to-[var(--islamic-teal)]" },
              { number: madrasahInfo.stats.teachers, label: "Teachers", icon: Award, color: "from-[var(--islamic-teal)] to-[var(--islamic-blue)]" },
              { number: `${new Date().getFullYear() - parseInt(madrasahInfo.established)}+`, label: "Years of Excellence", icon: Sparkles, color: "from-[var(--islamic-gold)] to-[var(--islamic-gold-dark)]" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="islamic-card rounded-2xl p-8 hover:scale-105 transition-all duration-300 group cursor-pointer">
                  <div className={`w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-shadow`}>
                    <stat.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-[var(--islamic-green)] to-[var(--islamic-teal)] bg-clip-text text-transparent">
                    {stat.number}
                  </h3>
                  <p className="text-[var(--islamic-navy)] font-semibold text-lg">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <IslamicDivider />

      {/* Departments Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 islamic-moroccan opacity-30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="flex justify-center mb-4">
              <IslamicDome className="w-24 h-16 text-[var(--islamic-gold)]" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[var(--islamic-green)] via-[var(--islamic-teal)] to-[var(--islamic-gold)] bg-clip-text text-transparent font-['Amiri']">
              Our Departments
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive Islamic education across multiple disciplines
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, index) => {
              const Icon = iconMap[dept.icon];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="islamic-card rounded-2xl p-6 h-full hover:scale-105 transition-all duration-300 group cursor-pointer">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--islamic-green)] to-[var(--islamic-teal)] flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow flex-shrink-0">
                        {Icon && <Icon className="w-7 h-7 text-white" />}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-2 text-[var(--islamic-navy)] group-hover:text-[var(--islamic-green)] transition-colors">
                          {dept.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {dept.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <IslamicDivider />

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-[var(--islamic-green)] via-[var(--islamic-teal)] to-[var(--islamic-blue)] text-white relative overflow-hidden">
        <div className="absolute inset-0 islamic-stars opacity-20"></div>
        <div className="absolute inset-0 islamic-pattern opacity-10"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center mb-6">
              <CrescentStar size={80} className="text-[var(--islamic-gold)]" />
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-['Amiri']">
              Join Our Islamic Education Journey
            </h2>
            <p className="text-xl mb-10 text-white/90 max-w-2xl mx-auto">
              Be part of a community dedicated to Islamic knowledge and spiritual growth
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/donate">
                <Button size="lg" className="bg-gradient-to-r from-[var(--islamic-gold)] to-[var(--islamic-gold-light)] hover:from-[var(--islamic-gold-dark)] hover:to-[var(--islamic-gold)] text-[var(--islamic-navy)] font-bold px-10 py-7 text-lg shadow-2xl hover:scale-105 transition-all duration-300">
                  <Heart className="w-5 h-5 mr-2 animate-pulse" />
                  Support Our Mission
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-md border-2 border-white/40 text-white hover:bg-white/20 px-10 py-7 text-lg hover:scale-105 transition-all duration-300">
                  Get in Touch
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
