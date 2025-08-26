import { ref, watchEffect, type InjectionKey } from 'vue'
import type { AuthState } from './auth.state'
import type { Auth } from '@/domain/entity/auth.interface'
import type { CreateUser } from '@/domain/entity/create-user.interface'
import {
  createUser as createUserService,
  loginUser as loginUserService,
} from '@/domain/api/auth/auth-service'
import type { LoginUser } from '@/domain/entity/login-user.interface'

export const authKey = Symbol() as InjectionKey<AuthState>

export const providerAuthStore = (): AuthState => {
  const storedAuth = localStorage.getItem('auth')
  const initialAuth: Auth | null = storedAuth ? JSON.parse(storedAuth) : null
  const auth = ref<Auth | null>(initialAuth)

  const isLoggedIn = ref<boolean>(!!initialAuth)

  const createUser = async (createUser: CreateUser) => {
    try {
      const data = await createUserService(createUser)
      auth.value = data
      isLoggedIn.value = true
    } catch (error) {
      console.error('Error creating user:', error)
    } finally {
      // Optionally handle any cleanup or final actions
    }
  }

  const loginUser = async (loginUser: LoginUser) => {
    try {
      const data = await loginUserService(loginUser)
      auth.value = data
      isLoggedIn.value = true
    } catch (error) {
      console.error('Error logging in user:', error)
    } finally {
      // Optionally handle any cleanup or final actions
    }
  }

  watchEffect(() => {
    if (auth.value) {
      localStorage.setItem('auth', JSON.stringify(auth.value))
    } else {
      localStorage.removeItem('auth')
    }
  })

  //   agregar login, interfaces, redireccion, conectar el loginForm con el store de Auth

  const store: AuthState = {
    // State
    auth,
    isLoggedIn,
    // Actions
    createUser,
    loginUser,
  }
  return store
}
