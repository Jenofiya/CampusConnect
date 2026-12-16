import { createContext } from 'react'
import type { RegistrationContextType } from './RegistrationTypes'

export const RegistrationContext =
  createContext<RegistrationContextType | undefined>(undefined)