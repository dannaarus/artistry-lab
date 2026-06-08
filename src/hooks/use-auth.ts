'use client'

const mockUser = {
  id: 'mock-user-1',
  email: 'sofia@artistrylab.com',
  user_metadata: { full_name: 'Sofía Rivera' },
}

export function useAuth() {
  return {
    user: mockUser,
    loading: false,
    signOut: () => { window.location.href = '/login' },
  }
}
