import { useEffect, useState, type ReactNode } from 'react'

import { apiRequest } from '../services/api'

import { EventContext } from './EventStore'
import type { CampusEvent } from './EventTypes'

interface BackendEvent {
  id: number
  title: string
  description: string
  category: string
  date: string
  startTime: string
  endTime?: string
  venue: string
  organizer: string
  registrations: number
  capacity: number
  status: string
  approvalStatus: string
  creatorRole: string
  brochureName?: string
  brochureUrl?: string
}

function formatTime(time?: string): string {
  if (!time) return ''

  const [hoursText, minutesText] = time.split(':')
  const hours = Number(hoursText)

  if (Number.isNaN(hours)) return time

  const period = hours >= 12 ? 'PM' : 'AM'
  const displayHours = hours % 12 || 12

  return `${String(displayHours).padStart(2, '0')}:${minutesText} ${period}`
}

function convertToBackendTime(time?: string): string | null {
  if (!time) return null

  const trimmed = time.trim()

  if (/^\d{2}:\d{2}(:\d{2})?$/.test(trimmed)) {
    return trimmed.length === 5 ? `${trimmed}:00` : trimmed
  }

  const match = trimmed.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)

  if (!match) {
    throw new Error(`Invalid event time: ${time}`)
  }

  let hours = Number(match[1])
  const minutes = Number(match[2])
  const period = match[3].toUpperCase()

  if (hours < 1 || hours > 12 || minutes > 59) {
    throw new Error(`Invalid event time: ${time}`)
  }

  if (period === 'PM' && hours !== 12) hours += 12
  if (period === 'AM' && hours === 12) hours = 0

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:00`
}

function mapBackendEvent(
  event: BackendEvent,
  isUserCreated: boolean,
): CampusEvent {
  return {
    id: event.id,
    title: event.title,
    description: event.description ?? '',
    category: event.category,
    date: event.date,
    time: formatTime(event.startTime),
    venue: event.venue,
    organizer: event.organizer,
    registrations: event.registrations ?? 0,
    capacity: event.capacity,
    status: event.status,
    approvalStatus: event.approvalStatus as
      | 'Pending'
      | 'Approved'
      | 'Rejected',
    isUserCreated,
    brochureName: event.brochureName,
  }
}

function createBackendPayload(event: Partial<CampusEvent>) {
  return {
    title: event.title,
    description: event.description,
    category: event.category,
    date: event.date,
    startTime: convertToBackendTime(event.time),
    endTime: convertToBackendTime(
      (event as CampusEvent & { endTime?: string }).endTime,
    ),
    venue: event.venue,
    organizer: event.organizer,
    capacity: event.capacity,
    brochureName: event.brochureName ?? null,
    brochureUrl:
      (event as CampusEvent & { brochureUrl?: string }).brochureUrl ?? null,
  }
}

export function EventProvider({
  children,
}: {
  children: ReactNode
}) {
  const [events, setEvents] = useState<CampusEvent[]>([])

  // Load approved events and the current user's own events.
  useEffect(() => {
    let active = true

    async function loadEvents() {
      try {
        const approvedEvents = await apiRequest<BackendEvent[]>('/events')

        let ownEvents: BackendEvent[] = []

        if (localStorage.getItem('campusconnect_token')) {
          try {
            ownEvents = await apiRequest<BackendEvent[]>('/events/my')
          } catch (error) {
            console.error('Could not load your events:', error)
          }
        }

        if (!active) return

        const ownEventIds = new Set(ownEvents.map((event) => event.id))
        const combinedEvents = new Map<number, CampusEvent>()

        approvedEvents.forEach((event) => {
          combinedEvents.set(
            event.id,
            mapBackendEvent(event, ownEventIds.has(event.id)),
          )
        })

        ownEvents.forEach((event) => {
          combinedEvents.set(
            event.id,
            mapBackendEvent(event, true),
          )
        })

        setEvents(Array.from(combinedEvents.values()))
      } catch (error) {
        console.error('Could not load events from backend:', error)
      }
    }

    loadEvents()

    return () => {
      active = false
    }
  }, [])

  // Create an event in PostgreSQL.
  const addEvent = async (event: Omit<CampusEvent, 'id'>) => {
    const createdEvent = await apiRequest<BackendEvent>('/events', {
      method: 'POST',
      body: JSON.stringify(createBackendPayload(event)),
    })

    const mappedEvent = mapBackendEvent(createdEvent, true)

    setEvents((previous) => [
      ...previous.filter((item) => item.id !== mappedEvent.id),
      mappedEvent,
    ])
  }

  // Update an existing event in PostgreSQL.
  const updateEvent = async (
    id: number,
    updatedData: Partial<CampusEvent>,
  ) => {
    const existingEvent = events.find((event) => event.id === id)

    if (!existingEvent) {
      throw new Error('Event not found.')
    }

    const updatedEvent = {
      ...existingEvent,
      ...updatedData,
    }

    const response = await apiRequest<BackendEvent>(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(createBackendPayload(updatedEvent)),
    })

    const mappedEvent = mapBackendEvent(response, true)

    setEvents((previous) =>
      previous.map((event) =>
        event.id === id ? mappedEvent : event,
      ),
    )
  }

  // Delete an event from PostgreSQL.
  const deleteEvent = async (id: number) => {
    await apiRequest<void>(`/events/${id}`, {
      method: 'DELETE',
    })

    setEvents((previous) =>
      previous.filter((event) => event.id !== id),
    )
  }

  // Approval API is not yet implemented in the backend.
  const reviewEvent = (
    id: number,
    status: 'Approved' | 'Rejected',
  ) => {
    console.warn(
      `Cannot ${status.toLowerCase()} event ${id}: backend approval API is not implemented yet.`,
    )
  }

  return (
    <EventContext.Provider
      value={{
        events,
        addEvent,
        updateEvent,
        deleteEvent,
        reviewEvent,
      }}
    >
      {children}
    </EventContext.Provider>
  )
}