'use client';

import { BookOpenIcon, DocumentTextIcon, DocumentCheckIcon, AcademicCapIcon } from '@heroicons/react/24/outline';

const resourcesData = [
  {
    id: 1,
    title: 'Library Resources',
    description: 'Access digital library catalogs, research databases, and academic journals.',
    icon: BookOpenIcon,
    url: '#',
    colorClass: {
      bg: 'bg-blue-50',
      text: 'text-blue-600'
    }
  },
  {
    id: 2,
    title: 'Course Materials',
    description: 'Download syllabi, lecture slides, and required reading materials.',
    icon: DocumentTextIcon,
    url: '#',
    colorClass: {
      bg: 'bg-green-50',
      text: 'text-green-600'
    }
  },
  {
    id: 3,
    title: 'Assignment Support',
    description: 'Writing center, tutoring services, and academic assistance.',
    icon: DocumentCheckIcon,
    url: '#',
    colorClass: {
      bg: 'bg-purple-50',
      text: 'text-purple-600'
    }
  },
  {
    id: 4,
    title: 'Academic Calendar',
    description: 'Important academic dates, exam schedules, and registration deadlines.',
    icon: AcademicCapIcon,
    url: '#',
    colorClass: {
      bg: 'bg-orange-50',
      text: 'text-orange-600'
    }
  }
];

export default function AcademicResources() {
  return (
    <section className="bg-white rounded-lg p-5 shadow-md">
      <div className="flex items-center space-x-2 mb-3">
        <span className="inline-flex items-center justify-center">
          <AcademicCapIcon className="w-5 h-5 text-blue-600" />
        </span>
        <h2 className="text-base font-semibold">Academic Resources</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {resourcesData.map((resource) => (
          <a 
            key={resource.id} 
            href={resource.url}
            className="group p-2.5 rounded-lg border border-gray-100 bg-white flex items-start space-x-2 transition-all hover:shadow-md hover:-translate-y-0.5"
          >
            <div className={`flex-shrink-0 p-1.5 rounded-md ${resource.colorClass.bg}`}>
              <span className="inline-flex items-center justify-center">
                <resource.icon className={`w-5 h-5 ${resource.colorClass.text}`} />
              </span>
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-sm group-hover:text-blue-600 transition-colors truncate">
                {resource.title}
              </h3>
              <p className="mt-0.5 text-xs text-gray-600 line-clamp-2">{resource.description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}