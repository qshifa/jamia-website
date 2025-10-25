"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, BookOpen, Home, Utensils, DollarSign, ArrowRight, CheckCircle, Copy, Check, Building2, Landmark, PiggyBank, Construction } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { madrasahInfo } from '@/lib/data';
import { CrescentStar, IslamicStar, IslamicDivider } from '@/components/IslamicDecoration';

// Bank Account Type
type BankAccount = {
  name: string;
  accountNumber: string;
  sortCode?: string;
  bank: string;
  branch?: string;
  country: string;
};

// Bank Account Details
const bankAccounts = [
  {
    id: 1,
    title: 'UK Account',
    subtitle: 'International Donations',
    icon: Landmark,
    color: 'from-[var(--islamic-gold)] to-[var(--islamic-gold-light)]',
    accounts: [
      {
        name: 'JAMIA DINIYA UK',
        accountNumber: '30809868',
        sortCode: '77-7301',
        bank: 'LLOYDS BANK, UK',
        country: '🇬🇧'
      } as BankAccount
    ]
  },
  {
    id: 2,
    title: 'Building Fund',
    subtitle: 'Infrastructure Development',
    icon: Landmark,
    color: 'from-[var(--islamic-green)] to-[var(--islamic-teal)]',
    accounts: [
      {
        name: 'JAMIA DINIA BUILDING FUND',
        accountNumber: '0271120310119',
        bank: 'AL ARAFAH ISLAMI BANK',
        branch: 'MOULVIBAZAR, BANGLADESH',
        country: '🇧🇩'
      } as BankAccount,
      {
        name: 'JAMIA DINIA BUILDING FUND',
        accountNumber: '20507770222880359',
        bank: 'ISLAMI BANK BANGLADESH PLC',
        branch: 'Chadinghat Outlet Agent Banking',
        country: '🇧🇩'
      } as BankAccount
    ]
  },
  {
    id: 3,
    title: 'Atim Fund',
    subtitle: 'Orphan & Poor Students',
    icon: Landmark,
    color: 'from-[var(--islamic-teal)] to-[var(--islamic-teal-light)]',
    accounts: [
      {
        name: 'JAMIA DINIA ATIM FUND',
        accountNumber: '0271120032104',
        bank: 'AL ARAFAH ISLAMI BANK',
        branch: 'MOULVIBAZAR, BANGLADESH',
        country: '🇧🇩'
      } as BankAccount
    ]
  },
  {
    id: 4,
    title: 'General Fund',
    subtitle: 'Day-to-Day Operations',
    icon: Landmark,
    color: 'from-[var(--islamic-navy)] to-[var(--islamic-green)]',
    accounts: [
      {
        name: 'JAMIA DINIA GENERAL FUND',
        accountNumber: '0271120310108',
        bank: 'AL ARAFAH ISLAMI BANK',
        branch: 'MOULVIBAZAR, BANGLADESH',
        country: '🇧🇩'
      } as BankAccount
    ]
  },
];

const donationImpact = [
  {
    icon: BookOpen,
    title: 'Education',
    description: 'Provide free Islamic education to underprivileged students',
    fund: 'General Fund',
  },
  {
    icon: Utensils,
    title: 'Food & Meals',
    description: 'Ensure nutritious meals for students throughout the year',
    fund: 'General Fund',
  },
  {
    icon: Home,
    title: 'Building Projects',
    description: 'Construct new classrooms, hostel, and facilities',
    fund: 'Building Fund',
  },
  {
    icon: Users,
    title: 'Orphan Support',
    description: 'Sponsor complete education for orphan students',
    fund: 'Atim Fund',
  },
];

const benefits = [
  'Tax-deductible donations',
  'Regular progress updates',
  'Transparent fund utilization',
  'Direct impact on students\' lives',
  'Supporting Islamic education',
  'Building a better community',
];

// Copy to clipboard component
const CopyButton = ({ text, label }: { text: string; label?: string }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1 px-3 py-1 bg-white/10 hover:bg-white/20 rounded-lg transition-all text-sm border border-white/20 hover:border-white/40"
      title={`Copy ${label || 'to clipboard'}`}
    >
      {copied ? (
        <>
          <Check className="w-3 h-3" />
          Copied!
        </>
      ) : (
        <>
          <Copy className="w-3 h-3" />
          Copy
        </>
      )}
    </button>
  );
};

export default function Donate() {
  return (
    <div className="flex flex-col bg-gradient-to-b from-white via-[var(--islamic-cream)] to-white">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-[var(--islamic-green)] via-[var(--islamic-teal)] to-[var(--islamic-green-light)] text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 islamic-pattern opacity-20"></div>
        <div className="absolute inset-0 islamic-stars opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <CrescentStar size={80} className="mx-auto mb-6 text-[var(--islamic-gold)]" />
            <h1 className="text-4xl md:text-6xl font-bold mb-4 font-['Amiri']">
              Support Our Mission
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-6 leading-relaxed">
              Your contribution helps us provide free education, food, and shelter to students in need
            </p>
            <div className="islamic-card p-6 max-w-2xl mx-auto">
              <p className="text-sm md:text-base italic leading-relaxed mb-2 text-gray-700">
                &quot;{madrasahInfo.quranVerse.text.substring(0, 150)}...&quot;
              </p>
              <p className="text-sm bg-gradient-to-r from-[var(--islamic-gold)] to-[var(--islamic-gold-dark)] bg-clip-text text-transparent font-bold">
                — {madrasahInfo.quranVerse.reference}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Islamic Divider */}
      <div className="container mx-auto px-4 py-8">
        <IslamicDivider />
      </div>

      {/* Bank Details Section - MAIN FEATURE */}
      <section className="py-16 relative">
        <div className="absolute inset-0 islamic-arabesque opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex justify-center mb-6">
                <Landmark className="w-16 h-16 text-[var(--islamic-gold)]" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 font-['Amiri']">
                <span className="bg-gradient-to-r from-[var(--islamic-green)] to-[var(--islamic-teal)] bg-clip-text text-transparent">
                  Bank Account Details
                </span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Choose a fund and make your direct bank transfer
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {bankAccounts.map((fund, index) => (
              <motion.div
                key={fund.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="islamic-card rounded-2xl p-6 h-full hover:scale-105 transition-all">
                  {/* Fund Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${fund.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <fund.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-1 font-['Amiri']">
                        <span className={`bg-gradient-to-r ${fund.color} bg-clip-text text-transparent`}>
                          {fund.title}
                        </span>
                      </h3>
                      <p className="text-sm text-gray-600">{fund.subtitle}</p>
                    </div>
                  </div>

                  {/* Bank Accounts */}
                  <div className="space-y-4">
                    {fund.accounts.map((account, accIndex) => (
                      <div key={accIndex} className="bg-gradient-to-br from-white/50 to-[var(--islamic-cream)]/50 rounded-xl p-5 border border-[var(--islamic-gold)]/20">
                        {/* Country Flag */}
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-3xl">{account.country}</span>
                          <CopyButton text={account.accountNumber} label="Account Number" />
                        </div>

                        {/* Account Details */}
                        <div className="space-y-2">
                          <div>
                            <p className="text-xs text-gray-500 mb-1">Account Name</p>
                            <p className="font-bold text-gray-900 text-sm md:text-base">{account.name}</p>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Account Number</p>
                              <p className="font-mono font-bold text-[var(--islamic-green)] text-sm md:text-base">
                                {account.accountNumber}
                              </p>
                            </div>

                            {account.sortCode && (
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Sort Code</p>
                                <p className="font-mono font-bold text-[var(--islamic-green)] text-sm md:text-base">
                                  {account.sortCode}
                                </p>
                              </div>
                            )}
                          </div>

                          <div>
                            <p className="text-xs text-gray-500 mb-1">Bank</p>
                            <p className="font-semibold text-gray-800 text-sm">
                              {account.bank}
                            </p>
                            {account.branch && (
                              <p className="text-xs text-gray-600 mt-1">{account.branch}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Islamic Divider */}
      <div className="container mx-auto px-4 py-8">
        <IslamicDivider />
      </div>

      {/* Impact Areas */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-['Amiri']">
                Where Your <span className="bg-gradient-to-r from-[var(--islamic-gold)] to-[var(--islamic-gold-dark)] bg-clip-text text-transparent">Donation Goes</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Choose how you want to make a difference in the lives of our students
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {donationImpact.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div className="islamic-card rounded-2xl p-6 h-full hover:scale-105 transition-all text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-[var(--islamic-gold)] to-[var(--islamic-gold-dark)] rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 font-['Amiri']">{item.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{item.description}</p>
                  <div className="inline-block bg-gradient-to-r from-[var(--islamic-green)] to-[var(--islamic-teal)] text-white px-4 py-2 rounded-lg text-sm font-semibold">
                    {item.fund}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Online Donation CTA */}
      <section className="py-16 bg-gradient-to-br from-[var(--islamic-navy)] via-[var(--islamic-green-dark)] to-[var(--islamic-green)] text-white relative overflow-hidden">
        <div className="absolute inset-0 islamic-pattern opacity-10"></div>
        <div className="absolute inset-0 islamic-stars opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="flex justify-center mb-6">
              <Heart className="w-16 h-16 text-[var(--islamic-gold)]" />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 font-['Amiri']">
              Or Donate Online
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Quick and secure online donation through our partner platform
            </p>
            
            <a
              href={madrasahInfo.donateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <button className="bg-gradient-to-r from-[var(--islamic-gold)] to-[var(--islamic-gold-light)] hover:from-[var(--islamic-gold-dark)] hover:to-[var(--islamic-gold)] text-[var(--islamic-navy)] font-bold px-12 py-5 rounded-xl shadow-lg hover:shadow-2xl transition-all text-lg flex items-center gap-3 mx-auto group">
                <Heart className="w-6 h-6 group-hover:scale-110 transition-transform" />
                Donate Online via HibaBox
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </a>

            <p className="text-sm text-white/70 mt-6">
              Secure payment processing • 100% Transparent • Tax Receipt Available
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 relative">
        <div className="absolute inset-0 islamic-moroccan opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 font-['Amiri']">
                Why <span className="bg-gradient-to-r from-[var(--islamic-gold)] to-[var(--islamic-gold-dark)] bg-clip-text text-transparent">Donate</span> to Us?
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                Your donations directly support students who would otherwise not have access to quality Islamic education. Every contribution makes a tangible difference in the lives of our students and their families.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center space-x-3 bg-white/60 backdrop-blur-sm p-3 rounded-lg border border-[var(--islamic-gold)]/20"
                  >
                    <CheckCircle className="w-6 h-6 text-[var(--islamic-green)] flex-shrink-0" />
                    <span className="text-gray-800 font-medium">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-gradient-to-br from-[var(--islamic-green)] via-[var(--islamic-teal)] to-[var(--islamic-green-light)] rounded-2xl p-8 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 islamic-stars opacity-10"></div>
                <div className="relative z-10">
                  <h3 className="text-3xl font-bold mb-6 font-['Amiri']">Our Impact</h3>
                  <div className="space-y-6">
                    <div className="islamic-card p-5">
                      <div className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-[var(--islamic-gold)] to-[var(--islamic-gold-light)] bg-clip-text text-transparent">1000+</div>
                      <p className="text-gray-700 font-semibold">Students Educated</p>
                    </div>
                    <div className="islamic-card p-5">
                      <div className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-[var(--islamic-gold)] to-[var(--islamic-gold-light)] bg-clip-text text-transparent">100%</div>
                      <p className="text-gray-700 font-semibold">Free Education & Facilities</p>
                    </div>
                    <div className="islamic-card p-5">
                      <div className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-[var(--islamic-gold)] to-[var(--islamic-gold-light)] bg-clip-text text-transparent">34+</div>
                      <p className="text-gray-700 font-semibold">Years of Service</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Islamic Divider */}
      <div className="container mx-auto px-4 py-8">
        <IslamicDivider />
      </div>

      {/* Contact Section */}
      <section className="py-16 bg-gradient-to-br from-[var(--islamic-cream)] to-white relative overflow-hidden">
        <div className="absolute inset-0 islamic-pattern opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="flex justify-center mb-6">
              <CrescentStar size={60} className="text-[var(--islamic-gold)]" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-['Amiri']">
              <span className="bg-gradient-to-r from-[var(--islamic-green)] to-[var(--islamic-teal)] bg-clip-text text-transparent">
                Have Questions?
              </span>
            </h2>
            <p className="text-gray-700 mb-8 text-lg leading-relaxed">
              Our team is here to help you with any questions about making a donation or understanding how your contribution will be used.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact">
                <button className="px-8 py-4 border-2 border-[var(--islamic-gold)] text-[var(--islamic-green)] hover:bg-[var(--islamic-gold)]/10 rounded-lg font-bold transition-all">
                  Contact Us
                </button>
              </a>
              <a href={madrasahInfo.whatsapp} target="_blank" rel="noopener noreferrer">
                <button className="bg-gradient-to-r from-[var(--islamic-green)] to-[var(--islamic-teal)] hover:from-[var(--islamic-green-dark)] hover:to-[var(--islamic-green)] text-white px-8 py-4 rounded-lg font-bold shadow-lg hover:shadow-2xl transition-all">
                  WhatsApp Support
                </button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
