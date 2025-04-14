'use client';

import { useState, useEffect, useRef } from 'react';
import { fetchDashboard } from "../lib/api";
import { 
  HomeIcon, 
  MapIcon, 
  BookOpenIcon, 
  ChatBubbleLeftRightIcon, 
  BellIcon, 
  CalendarIcon, 
  AcademicCapIcon, 
  UserGroupIcon, 
  ArrowRightIcon,
  MagnifyingGlassIcon,
  CalendarDaysIcon,
  ClockIcon,
  Cog6ToothIcon,
  XMarkIcon,
  ChevronRightIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';

// Main component for the Student Hub dashboard page.
// Manages UI state for popups, calendar, and sections.
// Currently uses mock data for demonstration; API integration is partial.
export default function Home() {
  // State hooks for managing UI elements and data
  const [dashboardData, setDashboardData] = useState(null);
  const [showEventsPopup, setShowEventsPopup] = useState(false);
  const [showAnnouncementsPopup, setShowAnnouncementsPopup] = useState(false);
  const [showCalendarPopup, setShowCalendarPopup] = useState(false);
  const [showAcademicPopup, setShowAcademicPopup] = useState(false);
  const [showServicesPopup, setShowServicesPopup] = useState(false);
  const [expandedSection, setExpandedSection] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  // Refs for popup content
  const eventsPopupRef = useRef(null);
  const announcementsPopupRef = useRef(null);
  const calendarPopupRef = useRef(null);
  const academicPopupRef = useRef(null);
  const servicesPopupRef = useRef(null);
  
  // Sample events data (replace with API call in production)
  const upcomingEvents = [
    {
      id: 1,
      title: "End of Semester Exam Week",
      date: "June 5-12, 2025",
      location: "Main Campus",
      description: "Final examinations for all modules. Check your personal timetable for specific times and venues."
    },
    {
      id: 2,
      title: "Campus Career Fair",
      date: "May 15, 2025",
      location: "Student Center",
      description: "Annual career fair with over 50 companies. Bring your resume and dress professionally."
    },
    {
      id: 3,
      title: "Student Leadership Conference",
      date: "May 20, 2025",
      location: "Conference Hall",
      description: "Build your leadership skills with workshops and keynote speakers from industry."
    },
    {
      id: 4,
      title: "Spring Graduation Ceremony",
      date: "June 25, 2025",
      location: "Main Auditorium",
      description: "Graduation ceremony for all students completing their degrees this semester."
    },
    {
      id: 5,
      title: "Easter Holiday Break",
      date: "April 7-14, 2025",
      location: "University Closed",
      description: "University closed for Easter break. All facilities will be unavailable during this period."
    },
    {
      id: 6,
      title: "Midterm Test Week",
      date: "April 22-26, 2025",
      location: "Various Venues",
      description: "Midterm assessments for all courses. Schedules will be posted in your student portal."
    },
    {
      id: 7,
      title: "International Students Welcome",
      date: "May 2, 2025",
      location: "Student Center",
      description: "Welcome event for international students with orientation and social activities."
    },
    {
      id: 8,
      title: "Research Symposium",
      date: "May 10, 2025",
      location: "Science Building Auditorium",
      description: "Annual research showcase featuring student and faculty projects."
    }
  ];

  // Sample announcements (replace with API call in production)
  const announcements = [
    {
      id: 1,
      title: "Library Extended Hours",
      content: "The main campus library will be open 24/7 during the final exam period.",
      date: "April 10, 2025"
    },
    {
      id: 2,
      title: "Campus WiFi Upgrade",
      content: "IT Services will be upgrading the campus WiFi infrastructure on April 15th. Brief outages expected.",
      date: "April 8, 2025"
    },
    {
      id: 3,
      title: "Student Government Elections",
      content: "Cast your vote for next year's student representatives by April 20th.",
      date: "April 5, 2025"
    }
  ];

  // Sample academic resources sections (replace with API call in production)
  const academicResources = [
    {
      id: "study-materials",
      title: "Study Materials",
      content: [
        { title: "Online Library Databases", link: "#" },
        { title: "E-Book Collections", link: "#" },
        { title: "Past Exam Papers", link: "#" },
        { title: "Research Journals", link: "#" }
      ]
    },
    {
      id: "guides",
      title: "Guides",
      content: [
        { title: "Effective Study Techniques", link: "#" },
        { title: "Research Methodology", link: "#" },
        { title: "Academic Writing Standards", link: "#" },
        { title: "Citation Guidelines", link: "#" }
      ]
    },
    {
      id: "support-resources",
      title: "Support Resources",
      content: [
        { title: "Writing Center", link: "#" },
        { title: "Tutoring Services", link: "#" },
        { title: "Academic Advisors", link: "#" },
        { title: "Learning Disability Support", link: "#" }
      ]
    }
  ];

  // Sample student services data (replace with API call in production)
  const studentServices = [
    {
      id: 1,
      title: "Counseling Services",
      description: "Schedule appointments with campus counselors for mental health support or academic guidance.",
      link: "#"
    },
    {
      id: 2,
      title: "Career Development",
      description: "Resume reviews, interview preparation, and career planning resources.",
      link: "#"
    },
    {
      id: 3,
      title: "Financial Aid Support",
      description: "Get assistance with scholarships, grants, and student loan information.",
      link: "#"
    },
    {
      id: 4,
      title: "Health Services",
      description: "Access campus health clinic for medical support, vaccinations, and health education.",
      link: "#"
    }
  ];

  // Add contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // Handle contact form input changes
  const handleContactInputChange = (e) => {
    const { name, value } = e.target;
    setContactForm({
      ...contactForm,
      [name]: value
    });
  };

  // Handle contact form submission (dummy function)
  const handleContactSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would submit the form data to a server
    console.log('Contact form submitted:', contactForm);
    // Reset form
    setContactForm({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    // Show confirmation message or close popup
    alert('Thank you for your message. We will get back to you soon!');
  };

  // Handle close-on-click-outside functionality
  useEffect(() => {
    function handleClickOutside(event) {
      if (showEventsPopup && eventsPopupRef.current && !eventsPopupRef.current.contains(event.target)) {
        setShowEventsPopup(false);
      }
      if (showAnnouncementsPopup && announcementsPopupRef.current && !announcementsPopupRef.current.contains(event.target)) {
        setShowAnnouncementsPopup(false);
      }
      if (showCalendarPopup && calendarPopupRef.current && !calendarPopupRef.current.contains(event.target)) {
        setShowCalendarPopup(false);
      }
      if (showAcademicPopup && academicPopupRef.current && !academicPopupRef.current.contains(event.target)) {
        setShowAcademicPopup(false);
      }
      if (showServicesPopup && servicesPopupRef.current && !servicesPopupRef.current.contains(event.target)) {
        setShowServicesPopup(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showEventsPopup, showAnnouncementsPopup, showCalendarPopup, showAcademicPopup, showServicesPopup]);

  // Toggle functions for popups
  const toggleEventsPopup = () => {
    setShowEventsPopup(!showEventsPopup);
  };

  const toggleAnnouncementsPopup = () => {
    setShowAnnouncementsPopup(!showAnnouncementsPopup);
  };

  const toggleCalendarPopup = () => {
    setShowCalendarPopup(!showCalendarPopup);
  };

  const toggleAcademicPopup = () => {
    setShowAcademicPopup(!showAcademicPopup);
  };

  const toggleServicesPopup = () => {
    setShowServicesPopup(!showServicesPopup);
  };

  // Toggle academic resource section expansion
  const toggleSection = (sectionId) => {
    if (expandedSection === sectionId) {
      setExpandedSection(null);
    } else {
      setExpandedSection(sectionId);
    }
  };

  // Calendar related functions
  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year, month) => {
    return new Date(year, month, 1).getDay();
  };

  // Previous and next month handlers
  const handlePrevMonth = () => {
    setCurrentMonth(prevMonth => {
      const newMonth = new Date(prevMonth);
      newMonth.setMonth(newMonth.getMonth() - 1);
      return newMonth;
    });
  };

  const handleNextMonth = () => {
    setCurrentMonth(prevMonth => {
      const newMonth = new Date(prevMonth);
      newMonth.setMonth(newMonth.getMonth() + 1);
      return newMonth;
    });
  };

  // Generate calendar for current month
  const generateCalendar = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDayOfMonth = getFirstDayOfMonth(year, month);
    
    const days = [];
    
    // Add empty days for the start of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day"></div>);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      // Check if there are events on this day
      const hasEvents = upcomingEvents.some(event => {
        const eventDate = new Date(event.date);
        return eventDate.getDate() === day && 
               eventDate.getMonth() === month && 
               eventDate.getFullYear() === year;
      });
      
      days.push(
        <div key={`day-${day}`} className={`calendar-day ${hasEvents ? 'has-events' : ''}`}>
          <div className="calendar-day-number">{day}</div>
          {hasEvents && (
            <div className="calendar-day-events">
              {upcomingEvents
                .filter(event => {
                  const eventDate = new Date(event.date);
                  return eventDate.getDate() === day && 
                         eventDate.getMonth() === month && 
                         eventDate.getFullYear() === year;
                })
                .map((event, index) => (
                  <div key={`event-${event.id}-${index}`} className="calendar-event">
                    {event.title}
                  </div>
                ))
              }
            </div>
          )}
        </div>
      );
    }
    
    return days;
  };
  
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
            <li className="nav-item active">
              <Link href="/" className="flex items-center w-full">
                <HomeIcon /> Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/map" className="flex items-center w-full">
                <MapIcon /> Campus Map
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/resources" className="flex items-center w-full">
                <BookOpenIcon /> Student Resources
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/chat" className="flex items-center w-full">
                <ChatBubbleLeftRightIcon /> Chat Bot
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
          <h2>Dashboard</h2>
          
          <div className="right-section">
            <div className="search-box">
              <MagnifyingGlassIcon className="search-icon" width={16} height={16} />
              <input type="text" placeholder="Search..." />
            </div>
            <div className="date">
              <CalendarDaysIcon width={16} height={16} />
              Friday, April 11, 2025
            </div>
          </div>
        </header>
        
        {/* Welcome Section */}
        <section className="dashboard-header">
          <h1>Welcome to IIE MSA Student Hub</h1>
          <p>Your central platform for campus resources, events, and support. Navigate your academic journey with ease using our interactive tools.</p>
          
          <div className="action-buttons">
            <Link href="/map" className="btn btn-primary">
              <ArrowRightIcon width={20} height={20} />
              Explore Campus
            </Link>
            <button onClick={toggleEventsPopup} className="btn btn-secondary">
              <CalendarIcon width={20} height={20} />
              Upcoming Events
            </button>
          </div>
        </section>
        
        <div className="content-container">
          {/* Resource Cards */}
          <section className="card-grid">
            {/* Campus Announcements */}
            <div className="card" onClick={toggleAnnouncementsPopup}>
              <div className="card-icon">
                <BellIcon />
              </div>
              <h3>Campus Announcements</h3>
              <p>Stay updated with important notifications and campus-wide announcements.</p>
            </div>
            
            {/* Events Calendar */}
            <div className="card" onClick={toggleCalendarPopup}>
              <div className="card-icon">
                <CalendarIcon />
              </div>
              <h3>Events Calendar</h3>
              <p>View and register for upcoming academic and social events on campus.</p>
            </div>
            
            {/* Academic Resources */}
            <div className="card" onClick={toggleAcademicPopup}>
              <div className="card-icon">
                <AcademicCapIcon />
              </div>
              <h3>Academic Resources</h3>
              <p>Access study materials, guides, and academic support resources.</p>
            </div>
            
            {/* Student Services */}
            <div className="card" onClick={toggleServicesPopup}>
              <div className="card-icon">
                <UserGroupIcon />
              </div>
              <h3>Student Services</h3>
              <p>Connect with support services including counseling and career guidance.</p>
            </div>
          </section>
          
          {/* Latest News */}
          <section className="news-section">
            <h2>Latest Campus News</h2>
            
            <div className="news-list">
              <div className="news-item">
                <h3>Campus Library Extended Hours</h3>
                <p>The main library will remain open until midnight during exam weeks to support student study needs.</p>
                <div className="news-date">
                  <ClockIcon />
                  April 5, 2025
                </div>
              </div>
              
              <div className="news-item">
                <h3>New Student Wellness Program</h3>
                <p>Join our new wellness initiative featuring yoga classes, meditation sessions, and nutritional guidance.</p>
                <div className="news-date">
                  <ClockIcon />
                  April 3, 2025
                </div>
              </div>
              
              <div className="news-item">
                <h3>Technology Workshop Series</h3>
                <p>Enhance your technical skills with our upcoming workshop series covering programming and digital tools.</p>
                <div className="news-date">
                  <ClockIcon />
                  March 28, 2025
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

      {/* Events Popup */}
      {showEventsPopup && (
        <div className="events-popup-overlay">
          <div className="events-popup" ref={eventsPopupRef}>
            <div className="events-popup-header">
              <h2>Upcoming Campus Events</h2>
              <button className="close-btn" onClick={toggleEventsPopup}>
                <XMarkIcon width={24} height={24} />
              </button>
            </div>
            <div className="events-popup-body">
              {upcomingEvents.map(event => (
                <div key={event.id} className="event-card">
                  <div className="event-date">
                    <CalendarIcon width={20} height={20} />
                    <span>{event.date}</span>
                  </div>
                  <h3 className="event-title">{event.title}</h3>
                  <div className="event-location">
                    <MapIcon width={16} height={16} />
                    <span>{event.location}</span>
                  </div>
                  <p className="event-description">{event.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Announcements Popup - Add confirmation button */}
      {showAnnouncementsPopup && (
        <div className="popup-overlay active">
          <div className="popup-content" ref={announcementsPopupRef}>
            <div className="popup-header">
              <h2>Campus Announcements</h2>
              <button className="popup-close-btn" onClick={toggleAnnouncementsPopup}>
                <XMarkIcon width={20} height={20} />
              </button>
            </div>
            <div className="popup-body">
              <div className="announcements-list">
                {announcements.map((announcement) => (
                  <div key={announcement.id} className="announcement-item">
                    <h3>{announcement.title}</h3>
                    <p>{announcement.content}</p>
                    <div className="announcement-date">{announcement.date}</div>
                  </div>
                ))}
              </div>
              <div className="notification-settings">
                <h3>Notification Settings</h3>
                <div className="notification-option">
                  <label>
                    <input type="checkbox" /> Receive email notifications
                  </label>
                </div>
                <div className="notification-option">
                  <label>
                    <input type="checkbox" /> Receive mobile notifications
                  </label>
                </div>
                <button className="confirm-button" onClick={toggleAnnouncementsPopup}>
                  Confirm Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Calendar Popup */}
      {showCalendarPopup && (
        <div className="popup-overlay active">
          <div className="popup-content calendar-popup" ref={calendarPopupRef}>
            <div className="popup-header">
              <h2>Events Calendar</h2>
              <button className="popup-close-btn" onClick={toggleCalendarPopup}>
                <XMarkIcon width={20} height={20} />
              </button>
            </div>
            <div className="calendar-container">
              <div className="calendar-header">
                <button className="btn btn-secondary" onClick={handlePrevMonth}>
                  Previous
                </button>
                <h3>{currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}</h3>
                <button className="btn btn-secondary" onClick={handleNextMonth}>
                  Next
                </button>
              </div>
              <div className="calendar-day-names">
                <div className="calendar-day-name">Sun</div>
                <div className="calendar-day-name">Mon</div>
                <div className="calendar-day-name">Tue</div>
                <div className="calendar-day-name">Wed</div>
                <div className="calendar-day-name">Thu</div>
                <div className="calendar-day-name">Fri</div>
                <div className="calendar-day-name">Sat</div>
              </div>
              <div className="calendar-grid">
                {generateCalendar()}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Academic Resources Popup */}
      {showAcademicPopup && (
        <div className="popup-overlay active">
          <div className="popup-content" ref={academicPopupRef}>
            <div className="popup-header">
              <h2>Academic Resources</h2>
              <button className="popup-close-btn" onClick={toggleAcademicPopup}>
                <XMarkIcon width={20} height={20} />
              </button>
            </div>
            <div className="dropdown-menu">
              {academicResources.map((section) => (
                <div key={section.id}>
                  <div 
                    className="dropdown-item" 
                    onClick={() => toggleSection(section.id)}
                  >
                    <h3>{section.title}</h3>
                    <ChevronRightIcon 
                      width={16} 
                      height={16} 
                      className={expandedSection === section.id ? "rotate-90 transform" : ""}
                    />
                  </div>
                  <div className={`dropdown-item-content ${expandedSection === section.id ? 'active' : ''}`}>
                    <ul className="resource-list">
                      {section.content.map((item, index) => (
                        <li key={index}>
                          <a href={item.link}>{item.title}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Student Services Popup - Updated layout */}
      {showServicesPopup && (
        <div className="popup-overlay active">
          <div className="popup-content" ref={servicesPopupRef}>
            <div className="popup-header">
              <h2>Student Services</h2>
              <button className="popup-close-btn" onClick={toggleServicesPopup}>
                <XMarkIcon width={20} height={20} />
              </button>
            </div>
            
            <div className="services-container">
              <div className="services-grid-container">
                <div className="services-grid">
                  {studentServices.map((service) => (
                    <div key={service.id} className="service-item">
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                      <a href={service.link} className="service-link">
                        Learn More <ArrowRightIcon width={16} height={16} />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="contact-form-container">
                <h3>Contact Student Services</h3>
                <form onSubmit={handleContactSubmit}>
                  <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      className="form-control"
                      value={contactForm.name}
                      onChange={handleContactInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      className="form-control"
                      value={contactForm.email}
                      onChange={handleContactInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <input 
                      type="text" 
                      id="subject" 
                      name="subject" 
                      className="form-control"
                      value={contactForm.subject}
                      onChange={handleContactInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      className="form-control"
                      value={contactForm.message}
                      onChange={handleContactInputChange}
                      required
                    ></textarea>
                  </div>
                  <div className="submit-btn-container">
                    <button type="submit" className="submit-btn">
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
