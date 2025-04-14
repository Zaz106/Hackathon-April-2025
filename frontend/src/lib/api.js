/**
 * Student Hub API Client
 * Handles communication with the backend API
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

/**
 * Fetches dashboard data from the API
 * @returns {Promise<Object>} Dashboard data
 */
export async function fetchDashboard() {
  // In a real application, this would be a fetch call to the backend API
  // For development, we'll return mock data
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return {
    classes: [
      {
        id: 1,
        name: 'Advanced Database Systems',
        time: '10:00 AM - 11:30 AM',
        location: 'CS Building, Room 305',
        instructor: 'Dr. Johnson'
      },
      {
        id: 2,
        name: 'Software Engineering Practices',
        time: '1:00 PM - 2:30 PM',
        location: 'Engineering Hall, Room 201',
        instructor: 'Prof. Patel'
      }
    ],
    assignments: [
      {
        id: 1,
        title: 'Database Normalization Project',
        course: 'Advanced Database Systems',
        status: 'Due tomorrow'
      },
      {
        id: 2,
        title: 'User Interface Design Prototype',
        course: 'Software Engineering Practices',
        status: 'Due in 3 days'
      },
      {
        id: 3,
        title: 'Security Analysis Report',
        course: 'Network Security',
        status: 'Due in 5 days'
      }
    ],
    announcements: [
      {
        id: 1,
        title: 'System Maintenance Notice',
        content: 'The student portal will be down for maintenance this Saturday from 2am-5am.',
        author: 'IT Department',
        timeAgo: '2 hours ago'
      },
      {
        id: 2,
        title: 'Registration Deadline Extended',
        content: 'The course registration deadline has been extended to April 15th to accommodate schedule changes.',
        author: 'Registrar Office',
        timeAgo: '1 day ago'
      }
    ]
  };
}

/**
 * Fetch all classes for the current student
 * @returns {Promise<Array<Object>>} A promise that resolves to an array of class objects.
 */
export async function fetchClasses() {
  try {
    const response = await fetch(`${API_URL}/api/student/classes`);
    if (!response.ok) {
      throw new Error('Failed to fetch classes');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching classes:', error);
    return [];
  }
}

/**
 * Fetch all assignments for the current student
 * @returns {Promise<Array<Object>>} A promise that resolves to an array of assignment objects.
 */
export async function fetchAssignments() {
  try {
    const response = await fetch(`${API_URL}/api/student/assignments`);
    if (!response.ok) {
      throw new Error('Failed to fetch assignments');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching assignments:', error);
    return [];
  }
}

/**
 * Fetch all announcements
 * @returns {Promise<Array<Object>>} A promise that resolves to an array of announcement objects.
 */
export async function fetchAnnouncements() {
  try {
    const response = await fetch(`${API_URL}/api/student/announcements`);
    if (!response.ok) {
      throw new Error('Failed to fetch announcements');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching announcements:', error);
    return [];
  }
}

/**
 * Fetches user profile data from the API
 * @returns {Promise<Object>} User profile data
 */
export async function fetchUserProfile() {
  // Simulate API delay and return mock data for development
  await new Promise(resolve => setTimeout(resolve, 200));
  
  return {
    name: 'John Smith',
    id: '2023104872',
    email: 'john.smith@student.msa.edu',
    program: 'Bachelor of Science in Computer Science',
    year: '3rd Year',
    advisor: 'Dr. Emily Chen',
    credits: {
      completed: 78,
      inProgress: 15,
      remaining: 27
    },
    gpa: 3.7
  };
}