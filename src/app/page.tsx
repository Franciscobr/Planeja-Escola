import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'

export default async function Home() {
  const c = await cookies()
  const token = c.get('token')?.value
  if (token) redirect('/dashboard')
  redirect('/login')
}
