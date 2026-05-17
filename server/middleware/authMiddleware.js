const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {
    const token = req.headers.authorization

    if (!token) {
        return res.status(401).json({ message: 'No token' })
    }
    try {
        const result = jwt.verify(token, 'secret_key')
        req.user = result
        next()
    }
    catch {
        return res.status(401).json({ message: 'Invalid token' })

    }
}

module.exports = authMiddleware