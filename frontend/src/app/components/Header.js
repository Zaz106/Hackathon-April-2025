'use client';

import { useState } from 'react';
import Image from 'next/image';
import { MagnifyingGlassIcon, BellIcon } from '@heroicons/react/24/outline';

export default function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo and Title */}
        <div className="flex items-center space-x-3">
          <div className="bg-primary-600 rounded-md p-1.5 flex items-center justify-center w-10 h-10 shadow-sm">
            <Image 
              src="/next.svg" 
              alt="IIE MSA Logo" 
              width={28} 
              height={28} 
              className="text-white"
            />
          </div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">IIE MSA Student Hub</h1>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md mx-6">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="w-5 h-5 text-gray-400" aria-hidden="true" />
            </div>
            <input
              type="text"
              className="block w-full bg-gray-50 border border-gray-200 rounded-lg py-2 pl-10 pr-3 text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all shadow-sm hover:shadow"
              placeholder="Search courses, resources, events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* User Actions */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button className="text-gray-600 hover:text-primary-600 relative p-1.5 rounded-full hover:bg-gray-100 transition-all">
            <span className="inline-flex items-center justify-center">
              <BellIcon className="w-5 h-5" />
            </span>
            <span className="absolute top-0 right-0 block h-2.5 w-2.5 rounded-full bg-red-500 transform translate-x-1/2 -translate-y-1/2 ring-2 ring-white"></span>
          </button>
          
          {/* User Avatar */}
          <div className="flex items-center">
            <div className="h-9 w-9 rounded-full bg-primary-600 flex items-center justify-center text-white font-medium shadow-sm hover:bg-primary-700 transition-colors cursor-pointer">
              <span className="text-sm">JS</span>
            </div>
          </div>

          {/* Mobile Search Toggle (only visible on mobile) */}
          <button className="md:hidden text-gray-600 hover:text-primary-600 p-1.5 rounded-full hover:bg-gray-100 transition-all">
            <span className="inline-flex items-center justify-center">
              <MagnifyingGlassIcon className="w-5 h-5" />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}