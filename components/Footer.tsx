import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Youtube, Mail, Phone, MapPin, Heart } from 'lucide-react';
import { IslamicDivider, CrescentStar, IslamicStar } from './IslamicDecoration';
import { madrasahInfo, socialLinks, quickLinks } from '@/lib/data';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[var(--islamic-navy)] via-[var(--islamic-green-dark)] to-[var(--islamic-green)] text-white relative overflow-hidden">
      {/* Islamic Pattern Background */}
      <div className="absolute inset-0 islamic-pattern opacity-10"></div>
      <div className="absolute inset-0 islamic-stars opacity-5"></div>
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 relative z-10">
        {/* Decorative Islamic Divider */}
        <div className="flex justify-center mb-8">
          <CrescentStar size={60} className="text-[var(--islamic-gold)]" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[var(--islamic-gold)] to-[var(--islamic-gold-dark)] rounded-lg flex items-center justify-center shadow-lg">
                <IslamicStar size={24} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-[var(--islamic-gold)] to-white bg-clip-text text-transparent font-['Amiri']">
                {madrasahInfo.name}
              </h3>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              {madrasahInfo.tagline}
            </p>
            <p className="text-sm text-gray-400">
              Established in {madrasahInfo.established}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.slice(0, 6).map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-400 hover:text-purple-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">{madrasahInfo.location}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <a href={`mailto:${madrasahInfo.email}`} className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                  {madrasahInfo.email}
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-pink-400 flex-shrink-0" />
                <a href={madrasahInfo.whatsapp} className="text-sm text-gray-400 hover:text-pink-400 transition-colors">
                  WhatsApp Support
                </a>
              </li>
            </ul>
          </div>

          {/* Social & Quranic Verse */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Connect With Us</h4>
            <div className="flex space-x-3 mb-6">
              <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[var(--islamic-gold)]/10 hover:bg-[var(--islamic-gold)] text-white rounded-lg flex items-center justify-center transition-all hover:scale-110 border border-[var(--islamic-gold)]/20 hover:border-[var(--islamic-gold)]">
                <Facebook className="w-5 h-5" />
              </a>
              <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[var(--islamic-gold)]/10 hover:bg-[var(--islamic-gold)] text-white rounded-lg flex items-center justify-center transition-all hover:scale-110 border border-[var(--islamic-gold)]/20 hover:border-[var(--islamic-gold)]">
                <Twitter className="w-5 h-5" />
              </a>
              <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[var(--islamic-gold)]/10 hover:bg-[var(--islamic-gold)] text-white rounded-lg flex items-center justify-center transition-all hover:scale-110 border border-[var(--islamic-gold)]/20 hover:border-[var(--islamic-gold)]">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            <div className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 backdrop-blur-sm p-4 rounded-lg border border-purple-500/30 shadow-xl">
              <p className="text-xs text-gray-300 italic leading-relaxed">
                &quot;{madrasahInfo.quranVerse.text.substring(0, 100)}...&quot;
              </p>
              <p className="text-xs text-yellow-400 mt-2 font-semibold">- {madrasahInfo.quranVerse.reference}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--islamic-gold)]/20 mt-8 pt-6 relative z-10">
        <div className="flex justify-center mb-4">
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-[var(--islamic-gold)] to-transparent"></div>
        </div>
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-300 gap-4">
            <p>&copy; {new Date().getFullYear()} {madrasahInfo.name}. All rights reserved.</p>
            <a 
              href="https://www.professionit.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-purple-400 transition-colors group"
            >
              <span className="text-gray-400">Developed & Maintained by</span>
              <span className="font-semibold text-purple-400 group-hover:text-purple-300">Profession IT Agency</span>
            </a>
          </div>
          <div className="text-center mt-3 pt-3 border-t border-gray-800/50">
            <p className="text-xs text-gray-600">
              Developer: <span className="text-gray-400 font-medium">চৌধুরী মাশকুর সালাম</span>
              {' '}<span className="text-gray-700">•</span>{' '}
              <a 
                href="https://www.professionit.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                www.professionit.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
