"use client";

import React, { useState } from 'react';
import { MagnifyingGlassIcon, FunnelIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function Dashboard() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Mock data for modules
  const modules = [
    { id: 1, code: 'CS101', name: 'Introduction to Programming', resources: 12 },
    { id: 2, code: 'CS201', name: 'Data Structures', resources: 8 },
    { id: 3, code: 'CS301', name: 'Algorithms', resources: 15 },
    { id: 4, code: 'MATH101', name: 'Calculus I', resources: 6 },
  ];

  // Mock data for timetable
  const timetableEvents = [
    { id: 1, day: 'Monday', time: '09:00 - 11:00', module: 'CS101', type: 'Lecture', location: 'Room A101' },
    { id: 2, day: 'Monday', time: '13:00 - 15:00', module: 'MATH101', type: 'Tutorial', location: 'Room B202' },
    { id: 3, day: 'Tuesday', time: '11:00 - 13:00', module: 'CS201', type: 'Lab', location: 'Lab C303' },
    { id: 4, day: 'Wednesday', time: '09:00 - 11:00', module: 'CS301', type: 'Lecture', location: 'Room A101' },
    { id: 5, day: 'Thursday', time: '15:00 - 17:00', module: 'CS101', type: 'Lab', location: 'Lab C303' },
    { id: 6, day: 'Friday', time: '13:00 - 15:00', module: 'CS301', type: 'Tutorial', location: 'Room B202' },
  ];

  // Data for charts
  const gradeData = {
    labels: ['CS101', 'CS201', 'CS301', 'MATH101'],
    datasets: [
      {
        label: 'Current Grade',
        data: [85, 72, 90, 78],
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
    ],
  };

  const attendanceData = {
    labels: ['Present', 'Absent', 'Excused'],
    datasets: [
      {
        data: [80, 10, 10],
        backgroundColor: [
          'rgba(75, 192, 192, 0.6)',
          'rgba(255, 99, 132, 0.6)',
          'rgba(255, 206, 86, 0.6)',
        ],
        borderColor: [
          'rgba(75, 192, 192, 1)',
          'rgba(255, 99, 132, 1)',
          'rgba(255, 206, 86, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  // Filter days for timetable
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Student Dashboard</h1>
      
      {/* Module Resources Section */}
      <section className="module-resources-section">
        <div className="section-header">
          <h2 className="text-2xl font-semibold">Module Resources</h2>
          
          <div className="section-controls">
            <div className="search-input">
              <MagnifyingGlassIcon className="w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search modules..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="filter-dropdown">
              <FunnelIcon className="w-5 h-5" />
              <span>Filter</span>
              <ChevronDownIcon className="w-4 h-4" />
              
              <div className="filter-options">
                {['All', 'Recent', 'Most Resources'].map(filter => (
                  <button 
                    key={filter}
                    className={activeFilter === filter ? 'active' : ''}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="module-cards-grid">
          {modules.map(module => (
            <div key={module.id} className="module-card">
              <div className="module-card-header">
                <h3 className="module-code">{module.code}</h3>
                <span className="resource-count">{module.resources} resources</span>
              </div>
              <h4 className="module-name">{module.name}</h4>
              <div className="resource-links">
                <a href="#" className="resource-link">Lecture Notes</a>
                <a href="#" className="resource-link">Assignments</a>
                <a href="#" className="resource-link">Reading List</a>
              </div>
              <button className="view-all-btn">View All Resources</button>
            </div>
          ))}
        </div>
      </section>
      
      {/* Timetable Section */}
      <section className="timetable-section">
        <h2 className="text-2xl font-semibold mb-4">Weekly Timetable</h2>
        
        <div className="timetable-grid">
          <div className="timetable-header">
            <div className="time-column-header">Time</div>
            {days.map(day => (
              <div key={day} className="day-column-header">{day}</div>
            ))}
          </div>
          
          <div className="timetable-body">
            {['09:00 - 11:00', '11:00 - 13:00', '13:00 - 15:00', '15:00 - 17:00'].map(timeSlot => (
              <div key={timeSlot} className="timetable-row">
                <div className="time-cell">{timeSlot}</div>
                {days.map(day => {
                  const event = timetableEvents.find(
                    e => e.day === day && e.time === timeSlot
                  );
                  
                  return (
                    <div key={`${day}-${timeSlot}`} className="day-cell">
                      {event && (
                        <div className="event-card">
                          <div className="event-module">{event.module}</div>
                          <div className="event-type">{event.type}</div>
                          <div className="event-location">{event.location}</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Results Section */}
      <section className="results-section">
        <h2 className="text-2xl font-semibold mb-4">Academic Results</h2>
        
        <div className="results-charts-grid">
          <div className="chart-container">
            <h3 className="chart-title">Current Grades</h3>
            <div className="chart-wrapper">
              <Bar 
                data={gradeData} 
                options={{
                  scales: {
                    y: {
                      beginAtZero: true,
                      max: 100,
                      ticks: {
                        callback: function(value) {
                          return value + '%';
                        }
                      }
                    }
                  },
                  plugins: {
                    legend: {
                      display: false
                    }
                  },
                  responsive: true,
                  maintainAspectRatio: false
                }}
              />
            </div>
          </div>
          
          <div className="chart-container">
            <h3 className="chart-title">Attendance Record</h3>
            <div className="chart-wrapper">
              <Doughnut 
                data={attendanceData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: 'bottom'
                    }
                  }
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
} 