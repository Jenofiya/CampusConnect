const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'
export interface AuthResponse {
  message: string
  fullName: string
  email: string
  role: 'STUDENT' | 'STAFF'
  token: string | null
  userId: number
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const token = localStorage.getItem('campusconnect_token')

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(
      data.message ||
        data.error ||
        `Request failed (${response.status}). Please try again.`,
    )
  }

  return data as T
}

export function registerUser(payload: {
  fullName: string
  email: string
  password: string
  role: 'STUDENT' | 'STAFF'
  department?: string
  designation?: string
  employeeId?: string
}) {
  return apiRequest<AuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function loginUser(payload: {
  email: string
  password: string
}) {
  return apiRequest<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}