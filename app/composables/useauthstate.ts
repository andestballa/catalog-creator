import type { Ref } from 'vue'

interface User {
  id: number
  email: string
}

export function useAuthState() {
  const loggedIn: Ref<boolean> = useState('auth-loggedIn', () => false)
  const user: Ref<User | null> = useState('auth-user', () => null)

  async function fetch() {
    try {
      const res = await $fetch<{ user: User | null }>('/api/session')
      loggedIn.value = !!res.user
      user.value = res.user
    } catch {
      loggedIn.value = false
      user.value = null
    }
  }

  return { loggedIn, user, fetch }
}
