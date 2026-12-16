export interface Registration {
  id: number
  eventId: number
  eventTitle: string
  date: string
  time: string
  venue: string
  organizer: string
  status: string
}

export interface RegistrationContextType {
  registrations: Registration[]
  registerForEvent: (eventId: number) => string
  cancelRegistration: (registrationId: number) => void
  hasRegistered: (eventId: number) => boolean
  getRegistrationCount: (eventId: number) => number
}