const jwt = require('jsonwebtoken')

function auth(req,res,next){
  const header = req.headers.authorization
  if(!header) return res.status(401).json({error:'missing token'})
  const parts = header.split(' ')
  if(parts.length !== 2) return res.status(401).json({error:'invalid token'})
  const token = parts[1]
  try{
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret')
    req.user = payload
    next()
  }catch(e){ return res.status(401).json({error:'invalid token'}) }
}

module.exports = auth
