// routes\url.routes.js
const express = require("express")
const {shortUrlFunction} = require("../controllers/url.controller")
const {sessionCheckMiddleware} = require("../middlewares/sessionCheck.middleware")


const router = express.Router()

// -------------------------------------  long url
router.post("/", sessionCheckMiddleware, shortUrlFunction)



module.exports = router