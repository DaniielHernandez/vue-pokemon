import type { Ref } from 'vue'

export type AuthState = {
  auth: Ref<null | { id: string; email: string; name: string }>
  isLoggedIn: Ref<boolean>
  createUser: (createUser: { email: string; password: string; name: string }) => Promise<void>
  loginUser: (loginUser: { email: string; password: string }) => Promise<void>
}
