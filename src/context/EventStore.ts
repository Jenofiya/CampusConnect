import { createContext } from 'react'
import type { EventContextType } from './EventTypes'

export const EventContext =
  createContext<EventContextType | undefined>(undefined)