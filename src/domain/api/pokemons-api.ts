import axios from 'axios'

export const pokemonsApi = axios.create({
  baseURL: 'https://pokeapi.co/api/v2',
  //   headers: {
  //     'Content-Type': 'application/json',
  //   },
})

// `baseURL`
