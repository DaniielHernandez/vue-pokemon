import type { App } from 'vue'
import { providerPokemnonStore } from './pokemon.store'
import { providerPreferencePokemonsStore } from './preference-pokemons.store'
import { providerAuthStore } from './auth/auth.store'

export type Store = {
  pokemons: ReturnType<typeof providerPokemnonStore>
  preferencePokemons: ReturnType<typeof providerPreferencePokemonsStore>
  auth: ReturnType<typeof providerAuthStore>
}

export const initialStores = (app: App) => {
  const pokemonsStore = providerPokemnonStore()
  const preferencePokemonsStore = providerPreferencePokemonsStore()
  const authStore = providerAuthStore()
  const stores: Store = {
    pokemons: pokemonsStore,
    preferencePokemons: preferencePokemonsStore,
    auth: authStore,
  }
  app.provide('store', stores)
}
