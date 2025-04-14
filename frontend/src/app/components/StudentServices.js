'use client';

import { 
  UserGroupIcon, 
  LifebuoyIcon, 
  CreditCardIcon, 
  BuildingOfficeIcon 
} from '@heroicons/react/24/outline';

const servicesData = [
  {
    id: 1,
    title: 'Counseling & Support',
    description: 'Mental health resources, academic counseling, and personal support services.',
    icon: LifebuoyIcon,
    url: '#',
    colorClass: {
      bg: 'bg-indigo-50',
      text: 'text-indigo-600'
    }
  },
  {
    id: 2,
    title: 'Financial Aid',
    description: 'Scholarships, bursaries, payment plans, and financial consultation.',
    icon: CreditCardIcon,
    url: '#',
    colorClass: {
      bg: 'bg-emerald-50',
      text: 'text-emerald-600'
    }
  },
  {
    id: 3,
    title: 'Residence & Housing',
    description: 'On-campus housing, residence life, and off-campus housing resources.',
    icon: BuildingOfficeIcon,
    url: '#',
    colorClass: {
      bg: 'bg-amber-50',
      text: 'text-amber-600'
    }
  },
  {
    id: 4,
    title: 'Student Activities',
    description: 'Clubs, organizations, campus events, and recreational programs.',
    icon: UserGroupIcon,
    url: '#',
    colorClass: {
      bg: 'bg-rose-50',
      text: 'text-rose-600'
    }
  }
];

export default function StudentServices() {
  return (
    <section className="bg-white rounded-lg p-5 shadow-md">
      <div className="flex items-center space-x-2 mb-3">
        <span className="inline-flex items-center justify-center">
          <UserGroupIcon className="w-5 h-5 text-blue-600" />
        </span>
        <h2 className="text-base font-semibold">Student Services</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {servicesData.map((service) => (
          <a 
            key={service.id} 
            href={service.url}
            className="group p-2.5 rounded-lg border border-gray-100 bg-white flex items-start space-x-2 transition-all hover:shadow-md hover:-translate-y-0.5"
          >
            <div className={`flex-shrink-0 p-1.5 rounded-md ${service.colorClass.bg}`}>
              <span className="inline-flex items-center justify-center">
                <service.icon className={`w-5 h-5 ${service.colorClass.text}`} />
              </span>
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-sm group-hover:text-blue-600 transition-colors truncate">
                {service.title}
              </h3>
              <p className="mt-0.5 text-xs text-gray-600 line-clamp-2">{service.description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}