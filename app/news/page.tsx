"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, ArrowRight, Newspaper } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface NewsPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image: string;
  category: string;
  author_name: string;
  created_at: string;
  views: number;
}

const categoryColors: Record<string, string> = {
  'Events': 'bg-blue-100 text-blue-700',
  'Announcements': 'bg-green-100 text-green-700',
  'Achievements': 'bg-purple-100 text-purple-700',
  'Infrastructure': 'bg-orange-100 text-orange-700',
};

export default function News() {
  const [newsArticles, setNewsArticles] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await fetch('/api/news?status=published');
      const data = await response.json();
      if (data.success) {
        setNewsArticles(data.news);
      }
    } catch (error) {
      console.error('Error fetching news:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateReadTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return `${minutes} min read`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (newsArticles.length === 0) {
    return (
      <div className="flex flex-col">
        <section className="bg-gradient-to-br from-green-600 to-emerald-600 text-white py-20">
          <div className="container mx-auto px-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">News & Media</h1>
              <p className="text-xl text-green-50 max-w-2xl mx-auto">Stay updated with the latest news, events, and announcements from Jamia Dinia</p>
            </motion.div>
          </div>
        </section>
        <section className="py-16">
          <div className="container mx-auto px-4 text-center">
            <Newspaper className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No News Available</h2>
            <p className="text-gray-600">Check back soon for updates and announcements.</p>
          </div>
        </section>
      </div>
    );
  }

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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">News & Media</h1>
            <p className="text-xl text-green-50 max-w-2xl mx-auto">
              Stay updated with the latest news, events, and announcements from Jamia Dinia
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="overflow-hidden hover:shadow-2xl transition-shadow border-t-4 border-green-600">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="aspect-video md:aspect-auto bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                  <Newspaper className="w-24 h-24 text-green-600" />
                </div>
                <div className="p-6 md:p-8 flex flex-col justify-center">
                  <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-3 w-fit">
                    Featured
                  </span>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {newsArticles[0].title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {newsArticles[0].excerpt || newsArticles[0].content.substring(0, 150) + '...'}
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-6">
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(newsArticles[0].created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {calculateReadTime(newsArticles[0].content)}
                    </span>
                    <span className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {newsArticles[0].author_name || 'Admin'}
                    </span>
                  </div>
                  <Button className="bg-gradient-to-r from-green-600 to-emerald-600 w-fit">
                    Read More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Latest <span className="gradient-text">Updates</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Recent news and announcements from our institution
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newsArticles.slice(1).map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 group">
                  <CardHeader>
                    <div className="aspect-video bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg mb-4 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Newspaper className="w-12 h-12 text-green-600" />
                    </div>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 w-fit ${categoryColors[article.category]}`}>
                      {article.category}
                    </span>
                    <CardTitle className="text-xl text-gray-900 line-clamp-2">{article.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 leading-relaxed mb-4 line-clamp-3">
                      {article.excerpt || article.content.substring(0, 120) + '...'}
                    </CardDescription>
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                      <span className="flex items-center">
                        <User className="w-3 h-3 mr-1" />
                        {article.author_name || 'Admin'}
                      </span>
                      <span className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {new Date(article.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                    <Button variant="outline" size="sm" className="w-full border-green-600 text-green-600 hover:bg-green-50">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Stay Informed
            </h2>
            <p className="text-xl text-green-50 mb-8">
              Subscribe to our newsletter to receive updates about events, programs, and announcements
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <input
                type="email"
                placeholder="Enter your email address"
                className="px-6 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white w-full sm:w-auto"
              />
              <Button size="lg" className="bg-white text-green-600 hover:bg-green-50">
                Subscribe
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
