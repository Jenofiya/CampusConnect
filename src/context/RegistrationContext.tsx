import { useState, type ReactNode } from 'react'
import { EventContext } from './EventStore'
import { useContext } from 'react'
import { RegistrationContext } from './RegistrationStore'
import type { Registration } from './RegistrationTypes'

export function RegistrationProvider({
  children,
}: {
  children: ReactNode
}) {
  const eventContext = useContext(EventContext)

  if (!eventContext) {
    throw new Error('RegistrationProvider must be inside EventProvider')
  }

  const { events } = eventContext

  const [registrations, setRegistrations] = useState<Registration[]>([])

  const hasRegistered = (eventId: number) =>
    registrations.some(
      (registration) => registration.eventId === eventId,
    )

  const getRegistrationCount = (eventId: number) =>
    registrations.filter(
      (registration) => registration.eventId === eventId,
    ).length

  const registerForEvent = (eventId: number): string => {
    const selectedEvent = events.find((event) => event.id === eventId)

    if (!selectedEvent) return 'Event not found.'

    if (selectedEvent.approvalStatus !== 'Approved') {
      return 'This event is not available for registration.'
    }

    if (hasRegistered(eventId)) {
      return 'You have already registered for this event.'
    }

    if (
      selectedEvent.registrations + getRegistrationCount(eventId) >=
      selectedEvent.capacity
    ) {
      return 'Sorry! This event is full.'
    }

    const newRegistration: Registration = {
      id: Date.now(),
      eventId: selectedEvent.id,
      eventTitle: selectedEvent.title,
      date: selectedEvent.date,
      time: selectedEvent.time,
      venue: selectedEvent.venue,
      organizer: selectedEvent.organizer,
      status: 'Confirmed',
    }

    setRegistrations((previous) => [...previous, newRegistration])

    return 'Registration successful!'
  }

  const cancelRegistration = (registrationId: number) => {
    setRegistrations((previous) =>
      previous.filter(
        (registration) => registration.id !== registrationId,
      ),
    )
  }

  return (
    <RegistrationContext.Provider
      value={{
        registrations,
        registerForEvent,
        cancelRegistration,
        hasRegistered,
        getRegistrationCount,
      }}
    >
      {children}
    </RegistrationContext.Provider>
  )
}