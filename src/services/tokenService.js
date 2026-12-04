import jwt from 'jsonwebtoken'

export function gerarToken(usuarioId) {
  const segredo = process.env.JWT_SECRET

  if (!segredo) {
    throw new Error('JWT_SECRET não foi configurado')
  }

  return jwt.sign({ sub: String(usuarioId) }, segredo, {
    algorithm: 'HS256',
    expiresIn: '30m',
  })
}
