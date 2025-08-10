import axios from 'axios'

export const api = axios.create({ baseURL: '/api' })

api.interceptors.request.use(cfg => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token')
    if (token) {
      cfg.headers = cfg.headers ?? {}
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ;(cfg.headers as any)['Authorization'] = `Bearer ${token}`
    }
  }
  return cfg
})
