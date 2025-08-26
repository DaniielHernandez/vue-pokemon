import axios from 'axios'

export const authApi = axios.create({
  baseURL: 'http://localhost:3000/api',
  //   headers: {
  //     'Content-Type': 'application/json',
  //   },
})

// `baseURL`
