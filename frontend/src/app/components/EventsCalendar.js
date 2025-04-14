'use client';

import { CalendarIcon, MapPinIcon, UserGroupIcon } from '@heroicons/react/24/outline';

// Sample events data - in a real app, this would come from an API
const eventsData = [
  {
    id: 1,
    title: 'Career Fair: Tech Industry',
    date: 'April 15, 2025',
    time: '10:00 AM - 2:00 PM',
    location: 'Student Center Hall',
    organizer: 'Career Development Office',
    type: 'career',
    typeClass: 'bg-blue-100 text-blue-800'
  },
  {
    id: 2,
    title: 'Data Science Workshop',
    date: 'April 18, 2025',
    time: '1:00 PM - 4:00 PM',
    location: 'Computing Lab B',
    organizer: 'Computer Science Department',
    type: 'academic',
    typeClass: 'bg-green-100 text-green-800'
  },
  {
    id: 3,
    title: 'Student Club Fair',
    date: 'April 20, 2025',
    time: '12:00 PM - 3:00 PM',
    location: 'Campus Quad',
    organizer: 'Student Activities Board',
    type: 'social',
    typeClass: 'bg-purple-100 text-purple-800'
  }
];

export default function EventsCalendar() {
  return (
    <section className="bg-white rounded-lg p-5 shadow-md">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center justify-center">
            <CalendarIcon className="w-5 h-5 text-blue-600" />
          </span>
          <h2 className="text-base font-semibold">Events Calendar</h2>
        </div>
        <button className="text-xs font-medium text-blue-600 hover:text-blue-800 transition-colors">
          View Calendar
        </button>
      </div>
      
      <div className="space-y-2.5">
        {eventsData.map((event) => (
          <div 
            key={event.id} 
            className="group p-2.5 rounded-lg border border-gray-100 bg-white flex hover:shadow-md hover:-translate-y-0.5 transition-all"
          >
            <div className="mr-3 flex-shrink-0 flex flex-col items-center justify-center rounded-lg w-11 bg-blue-50 text-blue-700 border border-blue-100">
              <span className="text-xs font-medium">{event.date.split(',')[0].split(' ')[0]}</span>
              <span className="text-sm font-bold">{event.date.split(' ')[1].replace(',', '')}</span>
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-sm truncate group-hover:text-blue-600 transition-colors">
                {event.title}
              </h3>
              <div className="mt-0.5 text-xs text-gray-600">{event.time}</div>
              
              <div className="mt-1 flex items-center text-xs text-gray-500">
                <span className="inline-flex items-center justify-center">
                  <MapPinIcon className="w-3.5 h-3.5 mr-1" />
                </span>
                <span className="truncate">{event.location}</span>
                
                <span className="mx-2 text-gray-300">•</span>
                
                <span className="inline-flex items-center justify-center">
                  <UserGroupIcon className="w-3.5 h-3.5 mr-1" />
                </span>
                <span className="truncate">{event.organizer}</span>
              </div>
            </div>
            
            <div className="ml-2 flex-shrink-0">
              <span className={`inline-block px-2 py-0.5 text-xs rounded-full ${event.typeClass}`}>
                {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}