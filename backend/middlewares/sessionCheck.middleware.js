// middlewares\sessionCheck.middleware.js
const jwt = require("jsonwebtoken")


exports.sessionCheckMiddleware = (req, res, next) =>{
    const token = req.cookies?.token
    console.log("🚀 ~ token:", token)
    if(!token){
        return res.status(401).json({error: "Please Login First"})
    }

    const userPayload = jwt.verify(token, process.env.JWT_SECRET)

    req.jwtpayload = userPayload

    next()
}