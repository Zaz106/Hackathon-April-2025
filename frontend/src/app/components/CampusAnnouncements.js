'use client';

import { BellIcon } from '@heroicons/react/24/outline';

// Sample announcements data - in a real app, this would come from an API
const announcementData = [
  {
    id: 1,
    title: 'Campus Maintenance Notice',
    content: 'The main library will be closed for renovations from April 15-20, 2025. Alternative study spaces will be available in the student center.',
    author: 'Facilities Management',
    date: 'April 9, 2025',
    priority: 'high',
    borderClass: 'border-l-primary-600',
    bgClass: 'bg-primary-50'
  },
  {
    id: 2,
    title: 'New Student Services Platform Launch',
    content: 'We are excited to announce the launch of our new student services platform, designed to streamline access to resources and support services.',
    author: 'Student Affairs Office',
    date: 'April 8, 2025',
    priority: 'medium',
    borderClass: 'border-l-secondary-600',
    bgClass: 'bg-secondary-50'
  },
  {
    id: 3,
    title: 'Upcoming Guest Lecture Series',
    content: 'Join us for our Distinguished Speaker Series featuring industry leaders discussing emerging technology trends.',
    author: 'Academic Affairs',
    date: 'April 5, 2025',
    priority: 'normal',
    borderClass: 'border-l-gray-400',
    bgClass: 'bg-gray-50'
  }
];

/**
 * Renders a component displaying a list of recent campus announcements.
 * Uses static sample data for demonstration purposes.
 */
export default function CampusAnnouncements() {
  return (
    <section className="bg-white rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center p-2 bg-primary-100 rounded-full">
            <BellIcon className="w-5 h-5 text-primary-600" />
          </span>
          <h2 className="text-lg font-semibold text-gray-800">Campus Announcements</h2>
        </div>
        <button className="text-sm font-medium text-primary-600 hover:text-primary-800 transition-colors px-2 py-1 hover:bg-primary-50 rounded">
          View All
        </button>
      </div>
      
      <div className="space-y-3.5 flex-grow">
        {announcementData.map((announcement) => (
          <div 
            key={announcement.id}
            className={`p-3.5 border-l-4 rounded-md ${announcement.bgClass} hover:shadow-md hover:-translate-y-1 transition-all duration-200 ${announcement.borderClass}`}
          >
            <div className="flex justify-between items-start">
              <h3 className="font-medium text-sm text-gray-800">{announcement.title}</h3>
              <span className="text-xs text-gray-500 font-medium">{announcement.date}</span>
            </div>
            <p className="text-sm text-gray-600 mt-2 line-clamp-2">{announcement.content}</p>
            <div className="mt-2 text-xs text-gray-500 flex items-center gap-1">
              <span className="font-medium">Posted by:</span> {announcement.author}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}