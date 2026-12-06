import jwt from 'jsonwebtoken'

export function exigirToken(req, res, next) {
  const authorization = req.get('Authorization') ?? ''
  const [, token] = /^Bearer\s+(\S+)$/i.exec(authorization) ?? []

  if (!token) {
    return res.status(401).json({ message: 'Token obrigatório.' })
  }

  try {
    const dados = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ['HS256'],
    })

    req.usuarioId = dados.sub
  } catch {
    return res.status(401).json({ message: 'Token inválido ou expirado.' })
  }

  return next()
}
