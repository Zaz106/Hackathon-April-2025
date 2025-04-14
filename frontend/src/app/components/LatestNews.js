'use client';

import { NewspaperIcon, ArrowRightIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';

const newsData = [
  {
    id: 1,
    title: 'MSA Students Excel in National Coding Competition',
    excerpt: 'A team of four IIE MSA students secured second place in the annual National Collegiate Coding Challenge.',
    image: '/globe.svg',
    category: 'Achievement',
    categoryColor: 'bg-blue-100 text-blue-700',
    date: 'April 8, 2025',
    readTime: '3 min read'
  },
  {
    id: 2,
    title: 'New Research Partnership with Leading Tech Firm',
    excerpt: 'IIE MSA announces a strategic research partnership with a leading global technology firm to enhance student learning opportunities.',
    image: '/window.svg',
    category: 'Partnership',
    categoryColor: 'bg-purple-100 text-purple-700',
    date: 'April 5, 2025',
    readTime: '4 min read'
  },
  {
    id: 3,
    title: 'Campus Sustainability Initiative Launches',
    excerpt: 'The student-led campus sustainability program aims to reduce carbon footprint and promote eco-friendly practices.',
    image: '/file.svg',
    category: 'Campus Life',
    categoryColor: 'bg-green-100 text-green-700',
    date: 'April 3, 2025',
    readTime: '2 min read'
  },
  {
    id: 4,
    title: 'Alumni Spotlight: Tech Entrepreneur Returns as Guest Lecturer',
    excerpt: 'Former MSA graduate and successful tech startup founder returns to campus as part of the distinguished speaker series.',
    image: '/globe.svg',
    category: 'Alumni',
    categoryColor: 'bg-amber-100 text-amber-700',
    date: 'April 1, 2025',
    readTime: '5 min read'
  }
];

export default function LatestNews() {
  return (
    <section className="mt-2">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center p-2 bg-primary-100 rounded-full">
            <NewspaperIcon className="w-5 h-5 text-primary-600" />
          </span>
          <h2 className="text-lg font-semibold text-gray-800">Latest Campus News</h2>
        </div>
        <a href="#" className="inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-800 transition-colors px-3 py-1.5 rounded-full hover:bg-primary-50">
          See all news
          <span className="inline-flex items-center justify-center ml-1.5">
            <ArrowRightIcon className="w-4 h-4" />
          </span>
        </a>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {newsData.map((news) => (
          <div 
            key={news.id} 
            className="bg-white rounded-xl overflow-hidden flex flex-col shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="relative h-40 w-full bg-gray-100 overflow-hidden">
              <Image 
                src={news.image} 
                alt={news.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute top-3 left-3">
                <span className={`inline-block px-2.5 py-1 text-xs font-medium rounded-full ${news.categoryColor}`}>
                  {news.category}
                </span>
              </div>
            </div>
            
            <div className="flex-1 p-4">
              <h3 className="font-semibold text-base text-gray-800 line-clamp-2 group-hover:text-primary-700 transition-colors">{news.title}</h3>
              <p className="mt-2 text-sm text-gray-600 line-clamp-2">{news.excerpt}</p>
            </div>
            
            <div className="px-4 pb-4 pt-2 border-t border-gray-100 flex items-center justify-between text-xs font-medium text-gray-500">
              <span>{news.date}</span>
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {news.readTime}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}