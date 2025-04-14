"use client";

import React from 'react';
import { 
  HomeIcon, 
  MapIcon, 
  BookOpenIcon, 
  ChatBubbleLeftRightIcon,
  MagnifyingGlassIcon,
  CalendarDaysIcon,
  BookmarkIcon,
  DocumentTextIcon,
  AcademicCapIcon,
  ClockIcon,
  Cog6ToothIcon,
  EnvelopeIcon,
  FunnelIcon,
  ArrowTopRightOnSquareIcon,
  UserIcon,
  CalendarIcon,
  ChevronDownIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import styles from './page.module.css';
import { Chart, registerables } from 'chart.js';

// Register Chart.js components
Chart.register(...registerables);

export default function ResourcesPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedModule, setExpandedModule] = useState(null);
  const [selectedDay, setSelectedDay] = useState('monday');
  
  const lineChartRef = useRef(null);
  const pieChartRef = useRef(null);
  const lineChartInstance = useRef(null);
  const pieChartInstance = useRef(null);

  // Sample modules data
  const modules = [
    {
      id: 1,
      code: 'CS101',
      title: 'Introduction to Computer Science',
      instructor: 'Dr. Sarah Johnson',
      type: 'core',
      semester: 'Fall 2025',
      description: 'Fundamental concepts of programming, algorithms, and computational thinking.',
      dates: {
        start: 'September 5, 2025',
        end: 'December 15, 2025'
      },
      syllabus: 'The course covers basic programming concepts, data structures, and algorithms.',
      resources: [
        { name: 'Course Notes', link: '#' },
        { name: 'Practice Exercises', link: '#' },
        { name: 'Reading Materials', link: '#' }
      ]
    },
    {
      id: 2,
      code: 'UI202',
      title: 'User Interface Design',
      instructor: 'Prof. Michael Chen',
      type: 'elective',
      semester: 'Fall 2025',
      description: 'Principles and practices of designing effective and intuitive user interfaces.',
      dates: {
        start: 'September 8, 2025',
        end: 'December 18, 2025'
      },
      syllabus: 'The course explores UI/UX principles, design systems, and interaction patterns.',
      resources: [
        { name: 'Design Toolkit', link: '#' },
        { name: 'Case Studies', link: '#' },
        { name: 'Prototyping Tools', link: '#' }
      ]
    },
    {
      id: 3,
      code: 'DB303',
      title: 'Database Systems',
      instructor: 'Dr. Amanda Rivera',
      type: 'core',
      semester: 'Spring 2026',
      description: 'Design, implementation and management of database systems with focus on SQL.',
      dates: {
        start: 'January 10, 2026',
        end: 'May 5, 2026'
      },
      syllabus: 'This course covers relational databases, SQL, normalization, and database design.',
      resources: [
        { name: 'SQL Exercises', link: '#' },
        { name: 'ERD Templates', link: '#' },
        { name: 'Database Projects', link: '#' }
      ]
    },
    {
      id: 4,
      code: 'WD401',
      title: 'Advanced Web Development',
      instructor: 'Prof. James Wilson',
      type: 'elective',
      semester: 'Spring 2026',
      description: 'Advanced concepts in modern web application development using React and Node.js.',
      dates: {
        start: 'January 12, 2026',
        end: 'May 8, 2026'
      },
      syllabus: 'The course covers advanced JavaScript, React, state management, and backend integration.',
      resources: [
        { name: 'React Patterns', link: '#' },
        { name: 'API Documentation', link: '#' },
        { name: 'Project Starter', link: '#' }
      ]
    },
    {
      id: 5,
      code: 'AI405',
      title: 'Artificial Intelligence Fundamentals',
      instructor: 'Dr. Emily Zhang',
      type: 'elective',
      semester: 'Fall 2025',
      description: 'Introduction to AI concepts, machine learning algorithms, and neural networks.',
      dates: {
        start: 'September 7, 2025',
        end: 'December 17, 2025'
      },
      syllabus: 'This course explores the foundations of AI, supervised and unsupervised learning, and practical applications.',
      resources: [
        { name: 'AI Algorithms', link: '#' },
        { name: 'Dataset Resources', link: '#' },
        { name: 'Python Libraries', link: '#' }
      ]
    },
    {
      id: 6,
      code: 'SE304',
      title: 'Software Engineering Practices',
      instructor: 'Prof. Robert Taylor',
      type: 'core',
      semester: 'Spring 2026',
      description: 'Best practices in software development including agile methodologies and testing strategies.',
      dates: {
        start: 'January 15, 2026',
        end: 'May 12, 2026'
      },
      syllabus: 'The course covers software development lifecycle, version control, testing, and deployment pipelines.',
      resources: [
        { name: 'Agile Handbook', link: '#' },
        { name: 'Testing Frameworks', link: '#' },
        { name: 'CI/CD Resources', link: '#' }
      ]
    }
  ];

  // Timetable data - each day with class sessions
  const timetable = {
    monday: [
      { id: 1, module: 'CS101', title: 'Introduction to Computer Science', time: '09:00 - 10:30', location: 'Room A204', type: 'lecture' },
      { id: 2, module: 'UI202', title: 'User Interface Design', time: '11:00 - 12:30', location: 'Design Studio C101', type: 'workshop' },
      { id: 3, module: 'CS101', title: 'Introduction to Computer Science', time: '14:00 - 15:30', location: 'Lab B305', type: 'practical' }
    ],
    tuesday: [
      { id: 4, module: 'DB303', title: 'Database Systems', time: '09:00 - 10:30', location: 'Room A208', type: 'lecture' },
      { id: 5, module: 'WD401', title: 'Advanced Web Development', time: '13:00 - 16:00', location: 'Computer Lab C305', type: 'practical' }
    ],
    wednesday: [
      { id: 6, module: 'UI202', title: 'User Interface Design', time: '10:00 - 11:30', location: 'Room A210', type: 'lecture' },
      { id: 7, module: 'DB303', title: 'Database Systems', time: '13:00 - 14:30', location: 'Lab B302', type: 'practical' }
    ],
    thursday: [
      { id: 8, module: 'WD401', title: 'Advanced Web Development', time: '09:00 - 10:30', location: 'Room A206', type: 'lecture' },
      { id: 9, module: 'CS101', title: 'Introduction to Computer Science', time: '11:00 - 12:30', location: 'Room A204', type: 'tutorial' }
    ],
    friday: [
      { id: 10, module: 'UI202', title: 'User Interface Design', time: '09:00 - 12:00', location: 'Design Studio C101', type: 'project' },
      { id: 11, module: 'DB303', title: 'Database Systems', time: '13:00 - 14:30', location: 'Room A208', type: 'tutorial' }
    ]
  };

  // Sample results data with weights added for pie chart
  const resultsData = {
    overall: {
      gpa: 3.75,
      totalCredits: 60,
      completedModules: 8,
      currentModules: 4
    },
    modules: [
      { name: 'CS101', grade: 'A', score: 92 },
      { name: 'UI202', grade: 'A-', score: 88 },
      { name: 'DB303', grade: 'B+', score: 85 },
      { name: 'WD401', grade: 'A', score: 95 }
    ],
    assignments: [
      { module: 'CS101', title: 'Algorithm Analysis', score: 90, maxScore: 100, date: '2025-10-15', weight: 20 },
      { module: 'CS101', title: 'Programming Project', score: 94, maxScore: 100, date: '2025-11-20', weight: 30 },
      { module: 'UI202', title: 'Interface Prototype', score: 85, maxScore: 100, date: '2025-10-10', weight: 15 },
      { module: 'UI202', title: 'Usability Study', score: 91, maxScore: 100, date: '2025-11-15', weight: 25 },
      { module: 'DB303', title: 'Database Design', score: 83, maxScore: 100, date: '2026-02-10', weight: 20 },
      { module: 'DB303', title: 'SQL Implementation', score: 87, maxScore: 100, date: '2026-03-15', weight: 30 },
      { module: 'WD401', title: 'Frontend Development', score: 92, maxScore: 100, date: '2026-02-20', weight: 15 },
      { module: 'WD401', title: 'Full Stack Project', score: 98, maxScore: 100, date: '2026-04-15', weight: 35 }
    ]
  };

  // Filter modules based on filter only
  const filteredModules = modules.filter(module => {
    // Filter by type only
    return activeFilter === 'all' || module.type === activeFilter;
  });

  // Function to handle module expansion
  const toggleModule = (id) => {
    if (expandedModule === id) {
      setExpandedModule(null);
    } else {
      setExpandedModule(id);
    }
  };

  // Time slots for the timetable
  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
  ];

  // Update the color palette to use shades of red
  const moduleColors = {
    CS101: '#e53e3e', // Bright red
    UI202: '#f56565', // Lighter red
    DB303: '#c53030', // Darker red
    WD401: '#fc8181', // Soft red
  };

  // Helper function to get module color with proper fallback
  const getModuleColorHex = (moduleCode) => {
    return moduleColors[moduleCode] || '#e53e3e'; // Default to bright red if module not found
  };

  // Initialize charts on component mount
  useEffect(() => {
    if (lineChartRef.current && pieChartRef.current) {
      // Clean up any existing chart instances first
      if (lineChartInstance.current) {
        lineChartInstance.current.destroy();
      }
      if (pieChartInstance.current) {
        pieChartInstance.current.destroy();
      }

      const moduleNames = Object.keys(resultsData.modules);
      const datasets = moduleNames.map((moduleName, index) => {
        const moduleColor = getModuleColorHex(moduleName);
        return {
          label: moduleName,
          data: resultsData.modules.map(a => a.score),
          borderColor: moduleColor,
          backgroundColor: moduleColor + '33', // Add transparency
          borderWidth: 2,
          tension: 0.2,
          pointBackgroundColor: moduleColor,
          pointBorderColor: '#fff',
          pointRadius: 4,
        };
      });

      const lineChartData = {
        labels: moduleNames.length > 0 
          ? resultsData.modules.map(a => a.name)
          : [],
        datasets,
      };

      // Create and store the chart instances in refs
      lineChartInstance.current = new Chart(lineChartRef.current, {
        type: 'line',
        data: lineChartData,
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false,
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 100,
              title: {
                display: true,
                text: 'Score (%)'
              }
            }
          }
        }
      });

      // Update the pie chart with red palette colors as well
      const moduleWeights = {
        'CS101': 25,
        'UI202': 20,
        'DB303': 30,
        'WD401': 25
      };

      // Different shades of red for the pie chart
      const pieColors = [
        '#e53e3e', // Bright red
        '#9b2c2c', // Dark red
        '#f56565', // Lighter red
        '#fc8181'  // Soft red
      ];
      
      pieChartInstance.current = new Chart(pieChartRef.current, {
        type: 'pie',
        data: {
          labels: moduleNames,
          datasets: [{
            data: moduleNames.map(name => moduleWeights[name] || 25),
            backgroundColor: pieColors,
            borderColor: '#ffffff',
            borderWidth: 2,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: false
            }
          }
        }
      });
    }

    // Cleanup on component unmount
    return () => {
      if (lineChartInstance.current) {
        lineChartInstance.current.destroy();
        lineChartInstance.current = null;
      }
      if (pieChartInstance.current) {
        pieChartInstance.current.destroy();
        pieChartInstance.current = null;
      }
    };
  }, [resultsData]); // Only re-run if resultsData changes

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-text">
              <span>IIE</span>MSA
            </div>
          </div>
          <div className="mt-2">Student Hub</div>
        </div>
        
        <nav>
          <ul className="nav-list">
            <li className="nav-item">
              <Link href="/" className="flex items-center w-full">
                <HomeIcon width={20} height={20} /> Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/map" className="flex items-center w-full">
                <MapIcon width={20} height={20} /> Campus Map
              </Link>
            </li>
            <li className="nav-item active">
              <Link href="/resources" className="flex items-center w-full">
                <BookOpenIcon width={20} height={20} /> Student Resources
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/chat" className="flex items-center w-full">
                <ChatBubbleLeftRightIcon width={20} height={20} /> Chat Bot
              </Link>
            </li>
          </ul>
        </nav>
        
        <div className="user-section">
          <div className="user-avatar">A</div>
          <div className="user-info">
            <div className="user-name">Admin User</div>
            <div className="user-email">admin@iemsa.com</div>
          </div>
          <div className="user-section-right">
            <Cog6ToothIcon width={20} height={20} />
          </div>
        </div>
      </aside>
      
      {/* Main Content */}
      <main className="main-content">
        {/* Header with Search */}
        <header className="header">
          <h2>Academic Resources</h2>
          
          <div className="right-section">
            <div className="search-box">
              <MagnifyingGlassIcon className="search-icon" width={16} height={16} />
              <input type="text" placeholder="Search resources..." />
            </div>
            <div className="date">
              <CalendarDaysIcon width={16} height={16} />
              Friday, April 11, 2025
            </div>
          </div>
        </header>
        
        <div className="page-container">
          <div className="page-header">
            <h1 className="page-title">Academic Resources Hub</h1>
            <p className="page-subtitle">Everything you need to succeed in your academic journey</p>
          </div>
          
          {/* Module Resources Section */}
          <section className={styles.moduleResourcesSection}>
            <div className="section-header">
              <h2 className="section-title">Module Resources</h2>
              <div className={styles.filterContainer}>
                <div className={styles.filterWrapper}>
                  <FunnelIcon width={16} height={16} className={styles.filterIcon} />
                  <select 
                    value={activeFilter}
                    onChange={(e) => setActiveFilter(e.target.value)}
                    className={styles.filterSelect}
                  >
                    <option value="all">All Modules</option>
                    <option value="core">Core Modules</option>
                    <option value="elective">Elective Modules</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className={styles.modulesGrid}>
              {filteredModules.map((module) => (
                <div 
                  key={module.id} 
                  className={`${styles.moduleCard} ${expandedModule === module.id ? styles.expanded : ''}`}
                >
                  <div className={styles.moduleCardHeader} onClick={() => toggleModule(module.id)}>
                    <div className={styles.moduleCodeBadge}>{module.code}</div>
                    <h3 className={styles.moduleTitle}>{module.title}</h3>
                    <ChevronDownIcon 
                      width={20} 
                      height={20} 
                      className={`${styles.moduleExpandIcon} ${expandedModule === module.id ? styles.rotate180 : ''}`}
                    />
                  </div>
                  
                  <div className={styles.moduleCardContent}>
                    <div className={styles.moduleInstructor}>
                      <UserIcon width={16} height={16} />
                      <span>{module.instructor}</span>
                    </div>
                    <div className={styles.moduleSemester}>
                      <CalendarIcon width={16} height={16} />
                      <span>{module.semester}</span>
                    </div>
                    <p className={styles.moduleDescription}>{module.description}</p>
                    
                    {expandedModule === module.id && (
                      <div className={styles.moduleDetails}>
                        <div className={styles.moduleDates}>
                          <h4>Key Dates</h4>
                          <div className={styles.dateRange}>
                            <span>Start: {module.dates.start}</span>
                            <span>End: {module.dates.end}</span>
                          </div>
                        </div>
                        
                        <div className={styles.moduleSyllabus}>
                          <h4>Syllabus</h4>
                          <p>{module.syllabus}</p>
                        </div>
                        
                        <div className={styles.moduleResourcesList}>
                          <h4>Resources</h4>
                          <ul>
                            {module.resources.map((resource, index) => (
                              <li key={index}>
                                <a href={resource.link} className={styles.resourceLink}>
                                  <DocumentTextIcon width={16} height={16} />
                                  <span>{resource.name}</span>
                                  <ArrowTopRightOnSquareIcon width={14} height={14} />
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
          
          {/* Timetable Section */}
          <section className={styles.timetableSection}>
            <div className="section-header">
              <h2 className="section-title">Weekly Timetable</h2>
            </div>
            
            <div className={styles.timetableContainer}>
              <div className={styles.sectionTitle}>Weekly Timetable</div>
              <div className={styles.timetableGrid}>
                <div className={styles.dayCell}>Time</div>
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
                  <div key={day} className={styles.dayCell}>{day}</div>
                ))}
                
                {timeSlots.map((timeSlot) => (
                  <React.Fragment key={timeSlot}>
                    <div className={styles.timeCell}>{timeSlot}</div>
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => {
                      // Find sessions for this day and time
                      const sessions = timetable[day.toLowerCase()].filter(
                        (session) => {
                          const sessionHour = parseInt(session.time.split(':')[0]);
                          const slotHour = parseInt(timeSlot.replace('am', '').replace('pm', '')) + 
                                          (timeSlot.includes('pm') && parseInt(timeSlot) !== 12 ? 12 : 0);
                          return sessionHour === slotHour;
                        }
                      );
                      
                      return (
                        <div key={`${day}-${timeSlot}`} className={styles.timeCell}>
                          {sessions.map((session, idx) => (
                            <div
                              key={`${session.id}-${session.time}`}
                              className={styles.sessionBlock}
                              style={{ borderLeftColor: getModuleColorHex(session.module) }}
                            >
                              <div className={styles.sessionTitle}>
                                {session.title}
                              </div>
                              <div className={styles.sessionInfo}>
                                <span>{session.time}</span>
                                <span>{session.location}</span>
                                <span>{session.type}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </section>
          
          {/* Results Section - Updated to use new CSS classes and structure */}
          <section className={styles.resultsSection}>
            <div className="section-header">
              <h2 className="section-title">Academic Results</h2>
            </div>
            
            <div className={styles.resultsOverview}>
              {/* Stats cards in a single row with drop shadows */}
              <div className={styles.statCards}>
                <div className={styles.statCard}>
                  <h3>GPA</h3>
                  <div className={styles.statValue}>{resultsData.overall.gpa}</div>
                </div>
                <div className={styles.statCard}>
                  <h3>Total Credits</h3>
                  <div className={styles.statValue}>{resultsData.overall.totalCredits}</div>
                </div>
                <div className={styles.statCard}>
                  <h3>Completed Modules</h3>
                  <div className={styles.statValue}>{resultsData.overall.completedModules}</div>
                </div>
                <div className={styles.statCard}>
                  <h3>Current Modules</h3>
                  <div className={styles.statValue}>{resultsData.overall.currentModules}</div>
                </div>
              </div>
            </div>

            <div className={styles.chartRow}>
              {/* Assignment Scores Line Chart */}
              <div className={styles.chartCard}>
                <h3 className={styles.chartTitle}>Assignment Scores</h3>
                <div className={styles.chartContainer}>
                  <canvas ref={lineChartRef} className={styles.assignmentScoresChart}></canvas>
                </div>
                <div className={styles.chartLegend}>
                  {resultsData.modules.map((module, index) => (
                    <div key={module.name} className={styles.legendItem}>
                      <div 
                        className={styles.legendColor} 
                        style={{ backgroundColor: getModuleColorHex(module.name) }}
                      ></div>
                      <span>{module.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Module Weightings Pie Chart */}
              <div className={styles.chartCard}>
                <h3 className={styles.chartTitle}>Module Weightings</h3>
                <div className={styles.chartContainer}>
                  <canvas ref={pieChartRef} className={styles.assignmentWeightsChart}></canvas>
                </div>
                <div className={styles.chartLegend}>
                  {resultsData.modules.map((module, index) => (
                    <div key={module.name} className={styles.legendItem}>
                      <div 
                        className={styles.legendColor} 
                        style={{ backgroundColor: getModuleColorHex(module.name) }}
                      ></div>
                      <span>{module.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
        
        {/* Footer */}
        <footer className="dashboard-footer">
          <div className="footer-container">
            <div className="footer-column">
              <h3>Quick Links</h3>
              <ul className="footer-links">
                <li><a href="#">Academic Calendar</a></li>
                <li><a href="#">Course Catalog</a></li>
                <li><a href="#">Library Services</a></li>
                <li><a href="#">Student Portal</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h3>Student Resources</h3>
              <ul className="footer-links">
                <li><a href="#">Student Handbook</a></li>
                <li><a href="#">Housing Information</a></li>
                <li><a href="#">IT Support</a></li>
                <li><a href="#">Financial Aid</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h3>Campus Services</h3>
              <ul className="footer-links">
                <li><a href="#">Health Center</a></li>
                <li><a href="#">Recreation Facilities</a></li>
                <li><a href="#">Dining Options</a></li>
                <li><a href="#">Parking & Transportation</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h3>Connect With Us</h3>
              <p>Follow us on social media for updates, news, and community events.</p>
              <div className="footer-social">
                <a href="#" className="social-icon" title="Facebook">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z"/>
                  </svg>
                </a>
                <a href="#" className="social-icon" title="Twitter">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334 0-.14 0-.282-.006-.422A6.685 6.685 0 0 0 16 3.542a6.658 6.658 0 0 1-1.889.518 3.301 3.301 0 0 0 1.447-1.817 6.533 6.533 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.325 9.325 0 0 1-6.767-3.429 3.289 3.289 0 0 0 1.018 4.382A3.323 3.323 0 0 1 .64 6.575v.045a3.288 3.288 0 0 0 2.632 3.218 3.203 3.203 0 0 1-.865.115 3.23 3.23 0 0 1-.614-.057 3.283 3.283 0 0 0 3.067 2.277A6.588 6.588 0 0 1 .78 13.58a6.32 6.32 0 0 1-.78-.045A9.344 9.344 0 0 0 5.026 15z"/>
                  </svg>
                </a>
                <a href="#" className="social-icon" title="Instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0H8zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z"/>
                  </svg>
                </a>
                <a href="#" className="social-icon" title="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/>
                  </svg>
                </a>
                <a href="#" className="social-icon" title="Email Us">
                  <EnvelopeIcon width={20} height={20} />
                </a>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>© 2025 IIE MSA Student Hub. All rights reserved.</p>
          </div>
        </footer>
      </main>
      
      {/* Modal for module details (if needed) */}
      {expandedModule && (
        <div className="module-modal-overlay" onClick={() => setExpandedModule(null)}>
          <div className="module-modal" onClick={(e) => e.stopPropagation()}>
            {/* Modal content would go here if needed for a separate modal view */}
          </div>
        </div>
      )}
    </div>
  );
} 