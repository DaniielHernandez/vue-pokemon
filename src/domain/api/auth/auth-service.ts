import type { CreateUser } from '@/domain/entity/create-user.interface'
import type { AuthREST } from '@/domain/models/auth.interface'
import { AuthMapper } from '@/domain/mappers/auth.mapper'
import type { LoginUser } from '@/domain/entity/login-user.interface'

// "Micro base de datos" local usando LocalStorage para fines formativos
const USERS_DB_KEY = 'mock_users_db'

const getLocalUsers = (): any[] => {
  const users = localStorage.getItem(USERS_DB_KEY)
  return users ? JSON.parse(users) : []
}

const saveLocalUsers = (users: any[]) => {
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(users))
}

export const createUser = async (userData: CreateUser) => {
  // Simulamos un retraso de red
  await new Promise((resolve) => setTimeout(resolve, 800))

  const users = getLocalUsers()

  if (users.find((u) => u.email === userData.email)) {
    throw new Error('El usuario ya existe')
  }

  const newUser = {
    ...userData,
    id: crypto.randomUUID(),
  }

  users.push(newUser)
  saveLocalUsers(users)

  const authResponse: AuthREST = {
    sub: newUser.id,
    email: newUser.email,
    name: newUser.name,
    accessToken: `mock-jwt-token-${newUser.id}`,
  }

  return AuthMapper.authRestToAuth(authResponse)
}

export const loginUser = async (loginData: LoginUser) => {
  await new Promise((resolve) => setTimeout(resolve, 800))

  const users = getLocalUsers()
  const user = users.find((u) => u.email === loginData.email && u.password === loginData.password)

  if (!user) {
    throw new Error('Credenciales inválidas')
  }

  const authResponse: AuthREST = {
    sub: user.id,
    email: user.email,
    name: user.name,
    accessToken: `mock-jwt-token-${user.id}`,
  }

  return AuthMapper.authRestToAuth(authResponse)
}
