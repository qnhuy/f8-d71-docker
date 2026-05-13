import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL

if (!API_URL) {
  throw new Error('Missing VITE_API_URL env variable')
}

const client = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

client.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error),
)

export async function get(path) {
  const response = await client.get(path)
  return response
}

export async function post(path, payload) {
  const response = await client.post(path, payload)
  return response
}
