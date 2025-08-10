export async function fetchProfessores(){
  const res = await fetch('/api/professores')
  const data = await res.json()
  return data?.data || data || []
}

export async function fetchProfessor(id:number){
  const res = await fetch(`/api/professores/${id}`)
  const data = await res.json()
  return data?.data || data || null
}

export async function createProfessor(payload:any){
  const res = await fetch('/api/professores', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)})
  return res.json()
}

export async function updateProfessor(id:number, payload:any){
  const res = await fetch(`/api/professores/${id}`, { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload)})
  return res.json()
}

export async function fetchAreas(){
  const res = await fetch('/api/areas')
  const data = await res.json()
  return data?.data || data || []
}
