export interface Event {
  id: number
  title: string
  description: string
  category: string
  date: string
  time: string
  venue: string
  organizer: string
  registrations: number
  capacity: number
  status: string
}

export const events: Event[] = [
  {
    id: 1,
    title: 'Tech Symposium 2026',
    description: 'Explore emerging technologies, technical competitions and innovative projects.',
    category: 'Technical',
    date: '2026-12-20',
    time: '09:00 AM',
    venue: 'Main Auditorium',
    organizer: 'Department of CSE',
    registrations: 120,
    capacity: 200,
    status: 'Open',
  },
  {
    id: 2,
    title: 'AI & Machine Learning Workshop',
    description: 'Learn the fundamentals of AI and build your first machine learning application.',
    category: 'Workshop',
    date: '2026-12-22',
    time: '10:00 AM',
    venue: 'Computer Lab 3',
    organizer: 'AI Club',
    registrations: 45,
    capacity: 60,
    status: 'Open',
  },
  {
    id: 3,
    title: 'Cultural Fest 2026',
    description: 'Celebrate creativity, music, dance and the diverse talents of our campus.',
    category: 'Cultural',
    date: '2026-12-25',
    time: '04:00 PM',
    venue: 'University Ground',
    organizer: 'Student Council',
    registrations: 350,
    capacity: 500,
    status: 'Open',
  },
  {
    id: 4,
    title: 'Web Development Bootcamp',
    description: 'A hands-on session covering modern frontend and backend development.',
    category: 'Workshop',
    date: '2026-12-28',
    time: '09:30 AM',
    venue: 'Innovation Lab',
    organizer: 'Coding Club',
    registrations: 60,
    capacity: 60,
    status: 'Full',
  },
  {
    id: 5,
    title: 'Sports Championship',
    description: 'Show your sporting spirit through exciting interdepartmental competitions.',
    category: 'Sports',
    date: '2027-01-05',
    time: '08:00 AM',
    venue: 'Sports Complex',
    organizer: 'Sports Committee',
    registrations: 80,
    capacity: 150,
    status: 'Open',
  },
]