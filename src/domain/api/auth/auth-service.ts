import type { CreateUser } from '@/domain/entity/create-user.interface'
import { authApi } from '@/domain/api/auth/auth-api'
import type { AuthREST } from '@/domain/models/auth.interface'
import { AuthMapper } from '@/domain/mappers/auth.mapper'
import type { LoginUser } from '@/domain/entity/login-user.interface'

export const createUser = async (createUser: CreateUser) => {
  const { data } = await authApi.post<AuthREST>('/auth/create-user', createUser)
  return AuthMapper.authRestToAuth(data)
}

export const loginUser = async (loginUser: LoginUser) => {
  const { data } = await authApi.post<AuthREST>('/auth/login', loginUser)
  return AuthMapper.authRestToAuth(data)
}
