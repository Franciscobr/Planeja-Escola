import jwt, { SignOptions } from 'jsonwebtoken'
const JWT_SECRET = process.env.JWT_SECRET || 'devsecret'
export function signToken(payload: object, expiresIn = '1h') {
  return jwt.sign(payload, JWT_SECRET, { expiresIn } as SignOptions)
}
export function verifyToken(token: string) {
  try { return jwt.verify(token, JWT_SECRET) } catch (e) { return null }
}
