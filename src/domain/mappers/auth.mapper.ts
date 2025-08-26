import type { AuthREST } from '@/domain/models/auth.interface'
import type { Auth } from '@/domain/entity/auth.interface'

export class AuthMapper {
  static authRestToAuth(authRest: AuthREST): Auth {
    return {
      id: authRest.sub,
      email: authRest.email,
      name: authRest.name,
      accessToken: authRest.accessToken,
    }
  }
}
