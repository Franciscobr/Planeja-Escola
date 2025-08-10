import { api } from './client'
export const AreasAPI = {
  list: () => api.get('/areas').then(r=>r.data),
  create: (data:any) => api.post('/areas', data).then(r=>r.data),
  update: (data:any) => api.put('/areas', data).then(r=>r.data),
  remove: (id:number) => api.delete('/areas', { data: { id } }).then(r=>r.data),
}
