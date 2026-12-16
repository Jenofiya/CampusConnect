import type { Event } from '../data/events'

export interface CampusEvent extends Event {
  approvalStatus: 'Pending' | 'Approved' | 'Rejected'
  isUserCreated: boolean
  brochureName?: string
}

export interface EventContextType {
  events: CampusEvent[]

  addEvent: (event: Omit<CampusEvent, 'id'>) => void

  updateEvent: (
    id: number,
    updatedData: Partial<CampusEvent>,
  ) => void

  deleteEvent: (id: number) => void

  reviewEvent: (
    id: number,
    status: 'Approved' | 'Rejected',
  ) => void
}